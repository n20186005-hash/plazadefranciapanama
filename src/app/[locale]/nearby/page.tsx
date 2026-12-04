import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { nearbyAlternates, nearbyLabels, places } from '@/lib/nearby';
import type { Locale } from '@/lib/topics';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: nearbyLabels[locale].nearby, description: nearbyLabels[locale].intro, alternates: nearbyAlternates(locale) };
}

export default async function Nearby({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const labels = nearbyLabels[locale];
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <a href={`/${locale}`} style={{ color: 'var(--accent)' }}>← Plaza de Francia</a>
        <h1 className="font-display text-4xl font-semibold mt-4 mb-3">{labels.nearby}</h1>
        <p className="max-w-3xl mb-8" style={{ color: 'var(--text-secondary)' }}>{labels.intro}</p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {places.map((place) => (
            <li key={place.slug} className="rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--border-color)', background: 'var(--bg-secondary)' }}>
              <a className="block hover:underline" href={`/${locale}/nearby/${place.slug}`}>
                {place.image && <img src={place.image} alt={place[locale].name} loading="lazy" className="w-full h-40 object-cover" />}
                <div className="p-5">
                  <h2 className="font-display text-xl font-semibold">{place[locale].name}</h2>
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{place[locale].lead}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
