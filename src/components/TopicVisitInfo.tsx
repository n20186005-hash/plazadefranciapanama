import { ATTRACTION } from '@/lib/site';
import { mapFor, nearbyLabels } from '@/lib/nearby';
import type { Locale } from '@/lib/topics';

const labels = {
  es: {
    access: 'Plaza y bóvedas en restauración. Sigue el cierre perimetral y usa solo los tramos peatonales habilitados.',
    casco: 'Barrio histórico de acceso público. Consulta por separado el horario de cada templo, museo y espacio cultural.',
    transport: 'Desde la estación 5 de Mayo camina por Avenida Central o toma un taxi hasta San Felipe. Para rodear el cierre, usa las calles abiertas desde Plaza Bolívar.',
    cascoTransport: 'Baja en 5 de Mayo (línea 1) y sigue Avenida Central hacia Santa Ana y San Felipe. Para entrar por Plaza Herrera, consulta la ruta C982 en MiBus.',
    manager: 'Restauración y patrimonio: Oficina del Casco Antiguo, Ministerio de Cultura de Panamá.',
    rating: '8.773 reseñas de Google Maps, cifra publicada en la página principal',
    vaultReviews: '510 reseñas del Paseo de Las Bóvedas, según la ficha de Google recopilada por Wanderlog',
    next: 'Sigue hacia el Teatro Nacional, la Catedral Metropolitana o el Museo del Canal.',
  },
  en: {
    access: 'The square and vaults are under restoration. Follow the perimeter barriers and use the open pedestrian sections.',
    casco: 'The historic district’s streets are public. Check visiting hours separately for each church, museum and cultural venue.',
    transport: 'From 5 de Mayo station, walk along Avenida Central or take a taxi to San Felipe. Use the open streets from Bolívar Square to go around the closure.',
    cascoTransport: 'Get off at 5 de Mayo (Line 1) and follow Avenida Central toward Santa Ana and San Felipe. For Herrera Square, check MiBus route C982.',
    manager: 'Heritage and restoration: Old Quarter Office, Panama Ministry of Culture.',
    rating: '8,773 Google Maps reviews, as displayed on the home page',
    vaultReviews: '510 reviews for Paseo de Las Bóvedas from the Google listing republished by Wanderlog',
    next: 'Continue to the National Theatre, Metropolitan Cathedral or Canal Museum.',
  },
  zh: {
    access: '法国广场和拱廊正在修复，请依围栏和行人标示绕行，走现场开放路段。',
    casco: '历史街区街道可自由步行，教堂、博物馆及其他文化场馆各有参观时段。',
    transport: '从地铁 5 de Mayo 站沿中央大道步行，或搭出租车到圣费利佩。可从玻利瓦尔广场沿开放街道绕开施工区。',
    cascoTransport: '搭地铁 1 号线到 5 de Mayo 站，沿中央大道经过圣安娜到圣费利佩。要从埃雷拉广场进入老城，可查看 MiBus 的 C982 路线。',
    manager: '遗产保护及修复由巴拿马文化部老城区办公室负责。',
    rating: 'Google 地图 8,773 条评价，沿用首页展示数据',
    vaultReviews: '拱廊步道 510 条评价，来自 Wanderlog 转载的 Google 景点资料',
    next: '接下来可以去国家剧院、圣玛丽亚主教座堂或运河博物馆。',
  },
};

export default function TopicVisitInfo({ id, locale }: { id: string; locale: Locale }) {
  const copy = labels[locale];
  const ui = nearbyLabels[locale];
  const casco = id === 'que-ver-en-casco-antiguo';
  const vaults = id === 'las-bovedas-panama';
  const name = casco ? 'Casco Antiguo de Panamá' : vaults ? 'Paseo de Las Bóvedas' : ATTRACTION.name;
  const maps = casco || vaults ? mapFor(name) : ATTRACTION.mapsShareUrl;
  return (
    <section className="rounded-2xl p-5 sm:p-6 mb-10" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
      <h2 className="font-display text-2xl font-semibold mb-4">{ui.info}</h2>
      <dl className="space-y-3" style={{ color: 'var(--text-secondary)' }}>
        <div><dt className="font-semibold">{ui.address}</dt><dd>{casco ? 'San Felipe y Santa Ana, Ciudad de Panamá' : vaults ? 'Punta de Chiriquí, San Felipe' : ATTRACTION.streetAddress}</dd></div>
        <div><dt className="font-semibold">{ui.visit}</dt><dd>{casco ? copy.casco : copy.access}</dd></div>
        <div><dt className="font-semibold">{ui.management}</dt><dd>{copy.manager}</dd></div>
        <div><dt className="font-semibold">{ui.transport}</dt><dd>{casco ? copy.cascoTransport : copy.transport}</dd></div>
        <div><dt className="font-semibold">{ui.reviews}</dt><dd>{vaults
          ? <p>4.6/5 · <a className="underline" href="https://wanderlog.com/es/place/details/163047/paseo-de-las-b%C3%B3vedas">{copy.vaultReviews}</a></p>
          : !casco && <p>{ATTRACTION.googleRating}/5 · {copy.rating}</p>}
          <a className="underline" href={maps}>{ui.open}</a>
        </dd></div>
      </dl>
      {vaults && <figure className="mt-5">
        <img src="/nearby/paseo-esteban-huertas.webp" alt={name} loading="lazy" className="max-h-72 w-full object-cover rounded-xl" />
        <figcaption className="text-sm mt-2"><a className="underline" href="https://commons.wikimedia.org/wiki/File:Paseo_General_Esteban_Huertas.jpg">{ui.image} · Wikimedia Commons</a></figcaption>
      </figure>}
      <p className="mt-4">{copy.next}</p>
      <a className="underline" href={`/${locale}/nearby`} style={{ color: 'var(--accent)' }}>{ui.nearby}</a>
    </section>
  );
}
