import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { nearbyLabels } from '@/lib/nearby';
import { SITE_NAME } from '@/lib/site';
import { TOPICS, TOPIC_IDS } from '@/lib/topics';

export default function TopicLinks() {
  const locale = useLocale();
  const t = useTranslations('topics');

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-4 text-center"
          style={{ color: 'var(--text-primary)' }}
        >
          {SITE_NAME}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <a href={`/${locale}/nearby`} className="group rounded-2xl p-6 transition-all hover:shadow-lg" style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}>
            <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-accent">{nearbyLabels[locale as keyof typeof nearbyLabels].nearby}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{nearbyLabels[locale as keyof typeof nearbyLabels].intro}</p>
          </a>
          {TOPIC_IDS.map((id) => {
            const slug = TOPICS[id][locale as 'es' | 'en' | 'zh'];
            return (
              <a
                key={id}
                href={`/${locale}/${slug}`}
                className="group rounded-2xl p-6 transition-all hover:shadow-lg"
                style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}
              >
                <h3
                  className="font-display text-lg font-semibold mb-2 group-hover:text-accent transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t(`${id}.title`)}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {t(`${id}.description`)}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
