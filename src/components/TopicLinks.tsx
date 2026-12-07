import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { nearbyLabels, places, visitLabels } from '@/lib/nearby';
import { SITE_NAME } from '@/lib/site';
import { TOPICS, TOPIC_IDS } from '@/lib/topics';

export default function TopicLinks() {
  const locale = useLocale();
  const t = useTranslations('topics');
  const language = locale as keyof typeof nearbyLabels;
  const featuredSlugs = [
    'plaza-bolivar', 'museo-del-canal', 'biomuseo',
    'museo-arte-religioso-colonial', 'casa-del-soldado', 'oratorio-san-felipe-neri',
    'museo-orden-de-la-merced', 'cafe-coca-cola', 'monumento-goethals', 'monumento-martires-9-enero', 'casa-de-la-municipalidad', 'parque-municipal-summit', 'parque-nacional-soberania', 'panama-rainforest-discovery-center', 'parque-recreativo-omar', 'parque-nacional-altos-de-campana', 'museo-de-la-libertad', 'parque-norte-chilibre',
  ];
  const featured = places.filter(({ slug }) => featuredSlugs.includes(slug));

  return (
    <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <section aria-labelledby="nearby-heading" className="mb-12">
          <h2 id="nearby-heading" className="font-display text-3xl sm:text-4xl font-semibold mb-4 text-center">
            {visitLabels[language].home}
          </h2>
          <p className="max-w-2xl mx-auto mb-5 text-center" style={{ color: 'var(--text-muted)' }}>{nearbyLabels[language].intro}</p>
          <ul className="grid gap-3 sm:grid-cols-3">
            {featured.map((place) => (
              <li key={place.slug}>
                <a href={`/${locale}/nearby/${place.slug}`} className="block rounded-2xl border p-4 hover:underline" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}>
                  {place[language].name}
                </a>
              </li>
            ))}
          </ul>
          <a href={`/${locale}/nearby`} className="block mt-4 text-center underline" style={{ color: 'var(--accent)' }}>{nearbyLabels[language].nearby}</a>
        </section>
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-4 text-center"
          style={{ color: 'var(--text-primary)' }}
        >
          {SITE_NAME}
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
