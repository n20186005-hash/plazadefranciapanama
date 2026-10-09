// Central site & entity configuration for Plaza de Francia (plazadefranciapanama.com).
// Every canonical URL / Schema.org node / NAP field reads from here so that the
// whole website stays consistent (single source of truth).

export const DOMAIN: string =
  process.env.CURRENT_SITE_DOMAIN || 'www.plazadefranciapanama.com';

export const BASE_URL: string = `https://${DOMAIN}`;

export const SITE_NAME = 'Plaza de Francia';

/** Google Business Profile / Maps data for the attraction (NAP + geo). */
export const ATTRACTION = {
  name: 'Plaza de Francia',
  alternateNames: [
    'Plaza de Francia',
    'French Plaza',
    'Plaza de Francia Panama City',
    '法国广场',
  ],
  streetAddress: 'C. 2a Oeste 85-81',
  addressLocality: 'Panamá',
  addressRegion: 'Provincia de Panamá',
  postalCode: '0801',
  addressCountry: 'PA',
  countryDisplay: 'Panama',
  latitude: 8.9500518,
  longitude: -79.5321984,
  plusCode: 'WFX9+W5',
  mapsShareUrl: 'https://maps.app.goo.gl/ty2EReDUHkHxLERm9',
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3502.4688239879038!2d-79.5321984!3d8.9500518!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8facaf3482c1021d%3A0x2ebf4e48351e5242!2sPlaza%20de%20Francia!5e1!3m2!1szh-CN!2s!4v1788937235376!5m2!1szh-CN!2s',
  officialTourismUrl: 'https://www.visitpanama.com/',
  miculturaHeritageUrl: 'https://micultura.gob.pa/category/patrimonio/',
  heroImage: '/gallery/plaza-de-francia-11.jpg',
  galleryBase: '/gallery/plaza-de-francia-',
  galleryCount: 21,
  googleRating: 4.6,
  googleReviewCount: 8773,
} as const;

/** Image candidates used for the Knowledge Graph / Open Graph picture node. */
export const SCHEMA_IMAGES: readonly string[] = [11, 8, 1, 5].map(
  (n) => `${BASE_URL}/gallery/plaza-de-francia-${n}.jpg`
);

export const GA_MEASUREMENT_ID = 'G-HXM22WWPKP';

export const MANIFEST_PATH = '/manifest.webmanifest';
export const SERVICE_WORKER_PATH = '/sw.js';
