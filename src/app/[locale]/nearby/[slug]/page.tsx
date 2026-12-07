import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { accommodationGuide, guideLabels, mapFor, nearbyAlternates, nearbyLabels, places, visitLabels } from '@/lib/nearby';
import ratingData from '@/lib/nearbyRatings.json';
import { BASE_URL } from '@/lib/site';
import type { Locale } from '@/lib/topics';

const ratings: Partial<Record<string, { score: number; count: number; source: string; date: string }>> = ratingData;

const walkingConnections: Partial<Record<string, string[]>> = {
  'museo-de-la-libertad': ['calzada-de-amador', 'biomuseo'],
  'parque-norte-chilibre': ['parque-municipal-summit', 'parque-nacional-soberania'],
  'parque-recreativo-omar': ['parque-urraca', 'iglesia-del-carmen'],
  'parque-urraca': ['parque-recreativo-omar'],
  'parque-nacional-altos-de-campana': ['parque-nacional-soberania', 'parque-municipal-summit'],
  'museo-orden-de-la-merced': ['iglesia-la-merced', 'plaza-herrera', 'plaza-santa-ana'],
  'iglesia-la-merced': ['museo-orden-de-la-merced', 'plaza-santa-ana', 'casa-de-la-municipalidad'],
  'casa-de-la-municipalidad': ['iglesia-la-merced', 'museo-orden-de-la-merced', 'plaza-santa-ana'],
  'parque-municipal-summit': ['parque-natural-metropolitano', 'miraflores', 'parque-nacional-soberania'],
  'parque-nacional-soberania': ['panama-rainforest-discovery-center', 'parque-municipal-summit'],
  'panama-rainforest-discovery-center': ['parque-nacional-soberania'],
  'parque-natural-metropolitano': ['parque-municipal-summit'],
  'plaza-herrera': ['museo-orden-de-la-merced'],
  'plaza-santa-ana': ['museo-orden-de-la-merced', 'iglesia-la-merced', 'cafe-coca-cola'],
  'iglesia-santa-ana': ['cafe-coca-cola'],
  'cafe-coca-cola': ['plaza-santa-ana', 'iglesia-santa-ana', 'museo-orden-de-la-merced'],
  'plaza-independencia': ['administracion-del-canal'],
  'administracion-del-canal': ['plaza-independencia', 'monumento-goethals'],
  'monumento-goethals': ['administracion-del-canal', 'monumento-martires-9-enero', 'calzada-de-amador'],
  'monumento-martires-9-enero': ['monumento-goethals', 'administracion-del-canal'],
  'calzada-de-amador': ['monumento-goethals'],
  'convento-santo-domingo': ['museo-arte-religioso-colonial'],
  'museo-arte-religioso-colonial': ['convento-santo-domingo', 'casa-del-soldado'],
  'casa-del-soldado': ['museo-arte-religioso-colonial'],
  'plaza-bolivar': ['oratorio-san-felipe-neri'],
  'oratorio-san-felipe-neri': ['plaza-bolivar', 'catedral-metropolitana'],
};

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

function findPlace(slug: string) {
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = findPlace(slug);
  const { name, lead } = place[locale];
  const alternates = nearbyAlternates(locale, `/${slug}`);
  return {
    title: name, description: lead, alternates,
    openGraph: { title: name, description: lead, url: alternates.canonical, images: place.image ? [`${BASE_URL}${place.image}`] : [] },
  };
}

export default async function AttractionPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = findPlace(slug);
  const labels = nearbyLabels[locale];
  const item = place[locale];
  const map = mapFor(place.mapName ?? place.es.name, place.address);
  const copy = visitLabels[locale];
  const guide = guideLabels[locale];
  const rating = ratings[slug];
  const ratingValue = rating ? `${rating.score.toFixed(1)}/5 (${rating.count.toLocaleString(locale)})` : '';
  const ratingDate = rating ? new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(rating.date)) : '';
  const lodging = guide.lodging[place.stayArea as keyof typeof guide.lodging];
  const mapLabel = copy.map.replace('{name}', item.name);
  const url = nearbyAlternates(locale, `/${slug}`).canonical;
  const index = places.indexOf(place);
  const nearbySlugs = new Set([
    ...(walkingConnections[slug] ?? []),
    places[(index + places.length - 1) % places.length].slug,
    places[(index + 1) % places.length].slug,
  ]);
  const related = [...nearbySlugs].map(findPlace);
  const structured = {
    '@context': 'https://schema.org', '@type': 'TouristAttraction', name: item.name, description: item.lead,
    url, hasMap: map, address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Panamá', addressCountry: 'PA' },
    ...(place.image ? { image: `${BASE_URL}${place.image}` } : {}),
  };
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-24">
        <article className="space-y-8">
          <header>
            <a href={`/${locale}/nearby`} style={{ color: 'var(--accent)' }}>← {labels.nearby}</a>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4 mb-3">{item.name}</h1>
            <p className="text-lg mb-4" style={{ color: 'var(--text-secondary)' }}>{item.tagline}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <span>{place.address}</span>
              <a href="#visitor-reviews" className="underline" style={{ color: 'var(--accent)' }}>{ratingValue || guide.readReviews}</a>
              <span>{item.access}</span>
              <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{mapLabel}</a>
            </div>
          </header>
          {place.image && (
            <figure>
              <img src={place.image} alt={item.name} className="max-h-96 w-full object-cover rounded-2xl" />
              <figcaption className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}><a href={place.credit} className="underline">{labels.image} · {new URL(place.credit).hostname.replace(/^www\./, '')}</a></figcaption>
            </figure>
          )}
          <section className="rounded-2xl border p-5 sm:p-7 space-y-3" style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}>
            <h2 className="font-display text-2xl">{copy.about}{locale === 'zh' ? '' : ' '}{item.name}</h2>
            <p>{item.managementNote}</p>
            <p>{item.history}</p>
            <a href={place.managementSource} className="inline-block text-sm underline" style={{ color: 'var(--accent)' }}>{labels.source}</a>
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-2xl">{guide.intro}</h2>
            <p>{item.detail}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{labels.plan}</h2>
            <p>{item.tip}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{guide.features}</h2>
            <p>{item.features ?? item.faq[0][1]}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{labels.info}</h2>
            <dl className="divide-y rounded-2xl border px-4" style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}>
              {[[guide.localName, place.es.name], [guide.city, locale === 'zh' ? '巴拿马城' : 'Ciudad de Panamá'], [labels.address, place.address], [labels.visit, item.access], [labels.cost, item.cost], [labels.management, item.managementNote], [labels.transport, item.transport], [guide.rate, ratingValue]].filter(([, value]) => value).map(([term, value]) => (
                <div key={term} className="grid sm:grid-cols-[1fr_2fr] gap-1 py-3"><dt className="font-semibold">{term}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{guide.hours}</h2>
            <p>{item.access}</p>
            {place.visitNotice && <a href={place.visitNotice} className="underline" style={{ color: 'var(--accent)' }}>{labels.source}</a>}
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{guide.admission}</h2>
            <p>{item.cost}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{labels.transport}</h2>
            <p>{item.transport}</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display text-2xl">{copy.highlights}</h2>
            <p>{item.guide}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{labels.route}</h2>
            <ol className="list-decimal pl-6 space-y-2">{item.route.map((step) => <li key={step}>{step}</li>)}</ol>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{guide.notices}</h2>
            <p>{item.notice}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{labels.photo}</h2>
            <p>{item.photo}</p>
            {place.gallery?.map(({ image, credit, caption }) => (
              <figure key={image} className="mt-4">
                <img src={image} alt={caption[locale]} loading="lazy" className="w-full max-h-96 object-cover rounded-2xl" />
                <figcaption className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <a href={credit} className="underline">{caption[locale]}</a>
                </figcaption>
              </figure>
            ))}
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{guide.stay}</h2>
            <p>{lodging}</p>
            <a href={accommodationGuide} className="underline" style={{ color: 'var(--accent)' }}>{guide.staySource}</a>
          </section>
          <section id="visitor-reviews">
            <h2 className="font-display text-2xl mb-3">{labels.reviews}</h2>
            {rating && (
              <p className="mb-2">
                <strong>{ratingValue}</strong>{' · '}
                <a href={rating.source} className="underline">{guide.scoreSource}</a>{' · '}
                <time dateTime={rating.date}>{ratingDate}</time>
              </p>
            )}
            <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{guide.readReviews}</a>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{labels.faq}</h2>
            <div className="space-y-3">
              {item.faq.map(([question, answer]) => <details key={question} className="rounded-lg p-4" style={{ background: 'var(--bg-secondary)' }}>
                <summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-2">{answer}</p>
              </details>)}
            </div>
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{guide.directions}</h2>
            <p className="mb-2">{place.address}{locale === 'zh' ? '，巴拿马城' : ', Ciudad de Panamá'}</p>
            <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{mapLabel}</a>
            {place.source && <a href={place.source} className="ml-5 underline" style={{ color: 'var(--accent)' }}>{labels.source}</a>}
          </section>
          <section>
            <h2 className="font-display text-2xl mb-3">{labels.nearby}</h2>
            <ul className="space-y-2">
              {related.map((next) => <li key={next.slug}><a className="underline" href={`/${locale}/nearby/${next.slug}`}>{next[locale].name}</a></li>)}
            </ul>
          </section>
        </article>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
    </>
  );
}
