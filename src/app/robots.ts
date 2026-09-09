import { MetadataRoute } from 'next';
import { BASE_URL, DOMAIN } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: DOMAIN,
  };
}
