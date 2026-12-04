import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['es', 'en', 'zh'],
  defaultLocale: 'es',
  localePrefix: 'always',
  pathnames: {
    '/': '/',
    '/nearby': '/nearby',
    '/nearby/[slug]': '/nearby/[slug]',
    '/privacy-policy': '/privacy-policy',
    '/terms-of-service': '/terms-of-service',
    '/cookie-settings': '/cookie-settings',
    // Topic (long-tail) pages — internal key maps to a per-locale slug.
    '/restauracion-plaza-de-francia': {
      es: '/restauracion-plaza-de-francia',
      en: '/plaza-de-francia-restoration',
      zh: '/plaza-de-francia-restoration',
    },
    '/historia-plaza-de-francia': {
      es: '/historia-plaza-de-francia',
      en: '/history-of-plaza-de-francia',
      zh: '/plaza-de-francia-history',
    },
    '/que-ver-en-casco-antiguo': {
      es: '/que-ver-en-casco-antiguo',
      en: '/casco-viejo-panama-city',
      zh: '/casco-viejo-panama-city',
    },
    '/plaza-de-francia-directions': {
      es: '/como-llegar-a-plaza-de-francia',
      en: '/plaza-de-francia-directions',
      zh: '/plaza-de-francia-directions',
    },
    '/las-bovedas-panama': {
      es: '/las-bovedas-panama',
      en: '/las-bovedas-panama',
      zh: '/las-bovedas-panama',
    },
  },
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
