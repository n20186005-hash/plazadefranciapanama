// Topic (long-tail) pages: a single source of truth for the slug used in each
// locale and the order they appear in internal links. The *internal* pathname
// key (used as the folder name under src/app/[locale]) is the key of this map;
// routing.ts maps it to the per-locale external slug so the language switcher
// and hreflang keep working across languages.

export type Locale = 'es' | 'en' | 'zh';
export type TopicSlugs = Record<Locale, string>;

export const TOPICS: Record<string, TopicSlugs> = {
  'restauracion-plaza-de-francia': { es: 'restauracion-plaza-de-francia', en: 'restauracion-plaza-de-francia', zh: 'restauracion-plaza-de-francia' },
  'historia-plaza-de-francia': { es: 'historia-plaza-de-francia', en: 'historia-plaza-de-francia', zh: 'historia-plaza-de-francia' },
  'que-ver-en-casco-antiguo': { es: 'que-ver-en-casco-antiguo', en: 'que-ver-en-casco-antiguo', zh: 'que-ver-en-casco-antiguo' },
  'plaza-de-francia-directions': { es: 'plaza-de-francia-directions', en: 'plaza-de-francia-directions', zh: 'plaza-de-francia-directions' },
  'las-bovedas-panama': { es: 'las-bovedas-panama', en: 'las-bovedas-panama', zh: 'las-bovedas-panama' },
};

export const TOPIC_IDS = Object.keys(TOPICS);

/** External URL for a topic in a given locale. */
export function topicUrl(baseUrl: string, id: string, locale: Locale): string {
  const slug = TOPICS[id]?.[locale];
  if (!slug) return `${baseUrl}/${locale}`;
  return `${baseUrl}/${locale}/${slug}`;
}
