import { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/site';
import { nearbyAlternates, nearbyLocales, places } from '@/lib/nearby';
import { TOPICS, TOPIC_IDS } from '@/lib/topics';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = nearbyLocales;
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings'];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
    for (const suffix of ['', ...places.map(({ slug }) => `/${slug}`)]) {
      const alternates = nearbyAlternates(locale, suffix);
      sitemap.push({ url: alternates.canonical, alternates: { languages: alternates.languages } });
    }
    for (const id of TOPIC_IDS) {
      const slug = TOPICS[id][locale as 'es' | 'en' | 'zh'];
      sitemap.push({
        url: `${BASE_URL}/${locale}/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return sitemap;
}
