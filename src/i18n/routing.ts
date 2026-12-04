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
    // Topic pages use the paths emitted by the static export.
    '/restauracion-plaza-de-francia': '/restauracion-plaza-de-francia',
    '/historia-plaza-de-francia': '/historia-plaza-de-francia',
    '/que-ver-en-casco-antiguo': '/que-ver-en-casco-antiguo',
    '/plaza-de-francia-directions': '/plaza-de-francia-directions',
    '/las-bovedas-panama': '/las-bovedas-panama',
  },
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
