import { getLocale, getTranslations } from 'next-intl/server';

/**
 * 实时天气 + 7 日预报 + 面向游客的可执行建议
 * 数据源：Open-Meteo（America/Panama 时区），坐标取 Plaza de Francia 所在位置。
 * 页面根据天气条件组合输出「出行穿搭 / 游玩安排 / 随身物品」建议，
 * 仅展示满足条件的条目；达到风险级别时置顶红色提醒。
 */
type WeatherPayload = {
  current_units?: {
    temperature_2m?: string;
    relative_humidity_2m?: string;
    apparent_temperature?: string;
    precipitation?: string;
    wind_speed_10m?: string;
  };
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    apparent_temperature?: number;
    weather_code?: number;
    precipitation?: number;
    wind_speed_10m?: number;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: Array<number | null>;
    uv_index_max?: Array<number | null>;
    wind_speed_10m_max?: Array<number | null>;
  };
};

const WEATHER_API_URL =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=8.9500518&longitude=-79.5321984' +
  '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,precipitation,wind_speed_10m' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,wind_speed_10m_max' +
  '&timezone=America%2FPanama&forecast_days=7';

/* ---------- 纯函数小工具 ---------- */

function wmoEmoji(code: number): string {
  if (code === 0) return '☀️';
  if (code === 1 || code === 2) return '🌤️';
  if (code === 3) return '☁️';
  if (code === 45 || code === 48) return '🌫️';
  if (code >= 51 && code <= 57) return '🌦️';
  if (code >= 61 && code <= 67) return '🌧️';
  if (code >= 71 && code <= 77) return '🌨️';
  if (code >= 80 && code <= 82) return '🌦️';
  if (code === 85 || code === 86) return '🌨️';
  if (code >= 95) return '⛈️';
  return '🌡️';
}

function fmt(value: number | null | undefined, digits = 0): string {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  const s = value.toFixed(digits);
  return s.replace(/\.0+$/, '');
}

function weekdayLabel(isoDate: string, locale: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  try {
    return date.toLocaleDateString(locale === 'zh' ? 'zh-CN' : locale === 'es' ? 'es-ES' : 'en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

type WeatherKind =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'heavy'
  | 'storm'
  | 'snow'
  | 'unknown';

/** 将 WMO 天气代码归类为口语化场景 */
function kindOf(code: number | undefined): WeatherKind {
  if (code === undefined) return 'unknown';
  if (code >= 95) return 'storm';
  if (code === 45 || code === 48) return 'fog';
  if (code === 65 || code === 67 || code === 82) return 'heavy';
  if (code === 61 || code === 63 || code === 66 || code === 80 || code === 81) return 'rain';
  if (code >= 51 && code <= 57) return 'drizzle';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code === 0 || code === 1) return 'clear';
  if (code === 2) return 'partly';
  if (code === 3) return 'cloudy';
  return 'unknown';
}

/** 蒲福风级：>=7 级（>=50 km/h）、5~6 级（29~49 km/h） */
function beaufortLevel(kmh: number | null | undefined): 0 | 5 | 7 {
  if (kmh === null || kmh === undefined || Number.isNaN(kmh)) return 0;
  if (kmh >= 50) return 7;
  if (kmh >= 29) return 5;
  return 0;
}

type Cat = 'dress' | 'plan' | 'bag';
type AdvKey =
  | 'heat_dress'
  | 'heat_plan'
  | 'heat_bag'
  | 'uv_plan'
  | 'uv_bag'
  | 'pop_dress'
  | 'pop_plan'
  | 'drizzle_dress'
  | 'drizzle_plan'
  | 'heavy_risk'
  | 'heavy_plan'
  | 'heavy_bag'
  | 'storm_risk'
  | 'storm_plan'
  | 'fog_risk'
  | 'fog_plan'
  | 'wind5_dress'
  | 'wind5_plan'
  | 'wind7_risk'
  | 'wind7_plan'
  | 'clear_plan'
  | 'cloudy_plan'
  | 'range_dress'
  | 'cold_dress'
  | 'cold_bag';

type Suggests = Record<AdvKey, string>;

export default async function WeatherSection() {
  const t = await getTranslations('weather');
  const locale = await getLocale();
  const conditions = ((t.raw('conditions') as Record<string, string>) || {}) as Record<string, string>;
  const suggests = ((t.raw('advice.suggests') as Record<string, string>) || {}) as Suggests;

  const trAdvice = (key: AdvKey): string => suggests[key] || '';

  let data: WeatherPayload | null = null;
  try {
    const res = await fetch(WEATHER_API_URL, {
      cache: 'force-cache',
      headers: { accept: 'application/json' },
    });
    if (res.ok) data = (await res.json()) as WeatherPayload;
  } catch {
    data = null;
  }

  const current = data?.current;
  const daily = data?.daily;
  const cUnits = data?.current_units || {};
  const hasData = Boolean(
    current &&
      typeof current.temperature_2m === 'number' &&
      daily &&
      Array.isArray(daily.time) &&
      daily.time.length > 0
  );

  const conditionName = (code?: number): string => {
    if (code === undefined) return t('unknown');
    return conditions[String(code)] || t('unknown');
  };

  /* ---------- 建议引擎（条件满足才输出，不满足直接隐藏） ---------- */

  const risks: string[] = [];
  const advice: Record<Cat, string[]> = { dress: [], plan: [], bag: [] };
  const addRisk = (key: AdvKey) => {
    const text = trAdvice(key);
    if (text) risks.push(text);
  };
  const addAdvice = (cat: Cat, key: AdvKey) => {
    const text = trAdvice(key);
    if (text) advice[cat].push(text);
  };

  const tMax = daily?.temperature_2m_max?.[0] ?? null;
  const tMin = daily?.temperature_2m_min?.[0] ?? null;
  const todayCode = daily?.weather_code?.[0];
  const pop = daily?.precipitation_probability_max?.[0] ?? null;
  const uv = daily?.uv_index_max?.[0] ?? null;
  const windMaxToday = daily?.wind_speed_10m_max?.[0] ?? null;
  const kind = kindOf(todayCode);
  const windLevel = Math.max(
    beaufortLevel(current?.wind_speed_10m),
    beaufortLevel(windMaxToday)
  );

  // 降水相关：概率 >=60%，或今日天气本身为雨/阵雨/毛毛雨
  if (kind === 'drizzle') {
    addAdvice('dress', 'drizzle_dress');
    addAdvice('plan', 'drizzle_plan');
  } else if (kind === 'rain' || pop !== null && pop >= 60) {
    addAdvice('dress', 'pop_dress');
    addAdvice('plan', 'pop_plan');
  }

  // 中到大雨
  if (kind === 'heavy') {
    addRisk('heavy_risk');
    addAdvice('plan', 'heavy_plan');
    addAdvice('bag', 'heavy_bag');
  }

  // 雷雨
  if (kind === 'storm') {
    addRisk('storm_risk');
    addAdvice('plan', 'storm_plan');
  }

  // 雾 / 浓雾
  if (kind === 'fog') {
    addRisk('fog_risk');
    addAdvice('plan', 'fog_plan');
  }

  // 高温 >=32℃（体感或预报最高温）
  const highTemp = Math.max(
    typeof tMax === 'number' ? tMax : -Infinity,
    typeof current?.temperature_2m === 'number' ? current.temperature_2m : -Infinity
  );
  if (highTemp >= 32) {
    addAdvice('dress', 'heat_dress');
    addAdvice('plan', 'heat_plan');
    addAdvice('bag', 'heat_bag');
  }

  // 紫外线 >=5
  if (typeof uv === 'number' && uv >= 5) {
    addAdvice('plan', 'uv_plan');
    addAdvice('bag', 'uv_bag');
  }

  // 昼夜温差 >8℃
  if (typeof tMax === 'number' && typeof tMin === 'number' && tMax - tMin > 8) {
    addAdvice('dress', 'range_dress');
  }

  // 低温（巴拿马极少出现，保留通用逻辑）
  if (typeof tMax === 'number' && tMax <= 10) {
    addAdvice('dress', 'cold_dress');
    addAdvice('bag', 'cold_bag');
  }

  // 风力：5~6 级与 >=7 级
  if (windLevel === 5) {
    addAdvice('dress', 'wind5_dress');
    addAdvice('plan', 'wind5_plan');
  } else if (windLevel === 7) {
    addRisk('wind7_risk');
    addAdvice('plan', 'wind7_plan');
  }

  // 晴好 / 阴天（仅在无雨时补充游玩建议，避免和下雨文案矛盾）
  if (kind === 'clear' || kind === 'partly') {
    addAdvice('plan', 'clear_plan');
  } else if (kind === 'cloudy') {
    addAdvice('plan', 'cloudy_plan');
  }

  /* ---------- 视图 ---------- */

  const columns: { icon: string; label: string; items: string[] }[] = [
    { icon: '👕', label: t('advice.catDress'), items: advice.dress },
    { icon: '🗺️', label: t('advice.catPlan'), items: advice.plan },
    { icon: '🎒', label: t('advice.catBag'), items: advice.bag },
  ].filter((col) => col.items.length > 0);

  const chip = (label: string, value: string | null, title?: string) => {
    if (!value) return null;
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs whitespace-nowrap"
        style={{ background: 'var(--bg-tertiary)' }}
        title={title}
      >
        <span style={{ color: 'var(--text-muted)' }}>{label}</span>
        <strong style={{ color: 'var(--text-primary)' }}>{value}</strong>
      </span>
    );
  };

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        {t.has('subtitle') && (
          <p className="text-sm leading-relaxed max-w-3xl mb-4" style={{ color: 'var(--text-muted)' }}>
            {t('subtitle')}
          </p>
        )}
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        {!hasData || !current || !daily ? (
          <p className="rounded-xl p-6" style={{ background: 'var(--card-bg)', color: 'var(--text-muted)' }}>
            {t('noData')}
          </p>
        ) : (
          <>
            {/* 风险提醒：有风险才置顶显示（红色） */}
            {risks.length > 0 && (
              <div
                className="mb-5 rounded-2xl p-5 flex gap-3"
                style={{
                  background: 'rgba(220,38,38,0.08)',
                  border: '1px solid rgba(220,38,38,0.45)',
                  borderLeft: '5px solid #dc2626',
                }}
                role="alert"
              >
                <span aria-hidden="true" className="text-2xl leading-none">
                  ⚠️
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-sm mb-1.5" style={{ color: '#dc2626' }}>
                    {t('advice.risk')}
                  </p>
                  <ul className="space-y-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {risks.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* 当前实况 */}
              <div
                className="rounded-2xl p-6 lg:col-span-1"
                style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)' }}
              >
                <p className="text-xs font-bold tracking-wider uppercase mb-2" style={{ color: 'var(--text-muted)' }}>
                  {t('current')}
                </p>
                <div className="flex items-end gap-2">
                  <span
                    className="text-2xl"
                    role="img"
                    aria-label={conditionName(current.weather_code)}
                  >
                    {wmoEmoji(current.weather_code ?? 0)}
                  </span>
                  <span
                    className="font-display text-5xl font-bold leading-none"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {fmt(current.temperature_2m)}
                  </span>
                  <span className="text-lg" style={{ color: 'var(--text-muted)' }}>
                    {cUnits.temperature_2m || '°C'}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {conditionName(current.weather_code)}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg p-3" style={{ background: 'var(--bg-tertiary)' }}>
                    <dt className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>{t('feels')}</dt>
                    <dd style={{ color: 'var(--text-primary)' }}>
                      {fmt(current.apparent_temperature)}
                      {cUnits.apparent_temperature || '°C'}
                    </dd>
                  </div>
                  <div className="rounded-lg p-3" style={{ background: 'var(--bg-tertiary)' }}>
                    <dt className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>{t('humidity')}</dt>
                    <dd style={{ color: 'var(--text-primary)' }}>
                      {fmt(current.relative_humidity_2m)}
                      {cUnits.relative_humidity_2m || '%'}
                    </dd>
                  </div>
                  <div className="rounded-lg p-3" style={{ background: 'var(--bg-tertiary)' }}>
                    <dt className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>{t('wind')}</dt>
                    <dd style={{ color: 'var(--text-primary)' }}>
                      {fmt(current.wind_speed_10m, 1)}
                      {cUnits.wind_speed_10m || 'km/h'}
                    </dd>
                  </div>
                  <div className="rounded-lg p-3" style={{ background: 'var(--bg-tertiary)' }}>
                    <dt className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>{t('precip')}</dt>
                    <dd style={{ color: 'var(--text-primary)' }}>
                      {fmt(current.precipitation, 1)}
                      {cUnits.precipitation || 'mm'}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* 未来多日预报 */}
              <div
                className="rounded-2xl p-6 lg:col-span-2"
                style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)' }}
              >
                <p className="text-xs font-bold tracking-wider uppercase mb-4" style={{ color: 'var(--text-muted)' }}>
                  {t('forecast')}
                </p>
                <ul className="space-y-1">
                  {daily.time?.map((date, i) => {
                    const code = daily.weather_code?.[i];
                    const high = daily.temperature_2m_max?.[i];
                    const low = daily.temperature_2m_min?.[i];
                    const rain = daily.precipitation_probability_max?.[i] ?? null;
                    return (
                      <li
                        key={date}
                        className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5"
                        style={{ background: 'var(--bg-tertiary)' }}
                      >
                        <span className="text-sm w-28 shrink-0" style={{ color: 'var(--text-secondary)' }}>
                          {weekdayLabel(date, locale)}
                        </span>
                        <span className="flex items-center gap-1.5 text-sm flex-1 min-w-0">
                          <span role="img" aria-hidden="true">{wmoEmoji(code ?? 0)}</span>
                          <span className="truncate" style={{ color: 'var(--text-secondary)' }}>
                            {conditionName(code)}
                          </span>
                        </span>
                        <span className="text-xs shrink-0" style={{ color: 'var(--accent)' }}>
                          {rain === null ? '—' : `${fmt(rain)}%`} {t('rainShort')}
                        </span>
                        <span className="text-sm whitespace-nowrap shrink-0" style={{ color: 'var(--text-primary)' }}>
                          {t('highShort')} {fmt(high)}° · {t('lowShort')} {fmt(low)}°
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {t('forecastNote')}
                </p>
              </div>
            </div>

            {/* 出行建议面板 */}
            <div
              className="mt-5 rounded-2xl p-6"
              style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3
                  className="font-display text-xl font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t('advice.title')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs whitespace-nowrap"
                    style={{ background: 'var(--bg-tertiary)' }}
                  >
                    <span aria-hidden="true">{wmoEmoji(todayCode ?? 0)}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{conditionName(todayCode)}</span>
                  </span>
                  {chip(t('highShort'), typeof tMax === 'number' ? `${fmt(tMax)}°` : null, 'Max')}
                  {chip(t('lowShort'), typeof tMin === 'number' ? `${fmt(tMin)}°` : null, 'Min')}
                  {chip(t('probLabel'), typeof pop === 'number' ? `${fmt(pop)}%` : null)}
                  {chip(t('uvShort'), typeof uv === 'number' ? `${fmt(uv)}` : null)}
                </div>
              </div>

              {risks.length === 0 && (
                <p className="mb-4 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  ✅ {t('advice.noRisk')}
                </p>
              )}

              {columns.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {columns.map((col) => (
                    <div
                      key={col.label}
                      className="flex-1 min-w-[220px] rounded-xl p-4"
                      style={{ background: 'var(--bg-tertiary)' }}
                    >
                      <p
                        className="flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase mb-3"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span aria-hidden="true">{col.icon}</span>
                        {col.label}
                      </p>
                      <ul className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {col.items.map((item, i) => (
                          <li key={i} className="flex gap-2">
                            <span aria-hidden="true" style={{ color: 'var(--accent)' }}>•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
