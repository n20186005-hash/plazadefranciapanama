import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { TOPICS, TOPIC_IDS } from '@/lib/topics';

export default function TopicLinks() {
  const locale = useLocale();
  const t = useTranslations('topics');
  const th = useTranslations('header');

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-4 text-center"
          style={{ color: 'var(--text-primary)' }}
        >
          {th('siteName')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
