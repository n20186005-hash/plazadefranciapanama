import { setRequestLocale, getMessages, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TopicVisitInfo from '@/components/TopicVisitInfo';
import { BASE_URL } from '@/lib/site';
import { TOPICS, TOPIC_IDS, type Locale } from '@/lib/topics';
import { routing } from '@/i18n/routing';

export function topicStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function topicMetadata(
  topicId: string,
  locale: string
): Promise<Metadata> {
  const messages = (await import(`@/messages/${locale}.json`)).default as any;
  const topic = messages?.topics?.[topicId];
  const slugs = TOPICS[topicId];
  const baseUrl = BASE_URL;
  const esUrl = `${baseUrl}/es/${slugs.es}`;
  const enUrl = `${baseUrl}/en/${slugs.en}`;
  const zhUrl = `${baseUrl}/zh/${slugs.zh}`;
  const selfUrl = locale === 'es' ? esUrl : locale === 'en' ? enUrl : zhUrl;

  return {
    title: topic?.title || 'Plaza de Francia',
    description: topic?.description || '',
    alternates: {
      canonical: selfUrl,
      languages: {
        es: esUrl,
        en: enUrl,
        zh: zhUrl,
        'x-default': esUrl,
      },
    },
  };
}

function renderRich(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary)">$1</strong>')
    .replace(/\n/g, '<br/>');
}

export default async function TopicPage({
  topicId,
  params,
}: {
  topicId: string;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ht = await getTranslations('header');
  const messages = (await getMessages()) as any;
  const topic = (messages?.topics?.[topicId]) as {
    title?: string;
    lead?: string;
    sections?: Array<{ title: string; content: string }>;
    faqTitle?: string;
    faq?: Array<{ q: string; a: string }>;
  } | undefined;

  if (!topic) return null;

  const localeKey = locale as Locale;
  const slug = TOPICS[topicId][localeKey];
  const selfUrl = `${BASE_URL}/${locale}/${slug}`;
  const homeHref = `/${locale}`;

  const otherTopics = TOPIC_IDS.filter((id) => id !== topicId);

  const sectionList = topic.sections || [];
  const faqItems = topic.faq || [];

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Plaza de Francia',
        item: `${BASE_URL}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: topic.title,
        item: selfUrl,
      },
    ],
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <Header />
      <main>
        <article className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
            <a
              href={homeHref}
              className="inline-flex items-center gap-2 text-sm font-medium mb-8 transition-colors"
              style={{ color: 'var(--accent)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              {ht('backToHome')}
            </a>

            <h1
              className="font-display text-3xl sm:text-4xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {topic.title}
            </h1>
            <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

            {topic.lead && (
              <p
                className="text-lg leading-relaxed mb-10"
                style={{ color: 'var(--text-secondary)' }}
              >
                {topic.lead}
              </p>
            )}

            <TopicVisitInfo id={topicId} locale={localeKey} />

            <div className="space-y-8">
              {sectionList.map((section, i) => (
                <section key={i}>
                  <h2
                    className="font-display text-xl sm:text-2xl font-semibold mb-3"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {section.title}
                  </h2>
                  <p
                    className="leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                    dangerouslySetInnerHTML={{ __html: renderRich(section.content) }}
                  />
                </section>
              ))}
            </div>

            {faqItems.length > 0 && (
              <section className="mt-12">
                <h2
                  className="font-display text-xl sm:text-2xl font-semibold mb-6"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {topic.faqTitle}
                </h2>
                <div className="space-y-4">
                  {faqItems.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-xl p-5"
                      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                    >
                      <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                        {item.q}
                      </h3>
                      <p className="leading-relaxed text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {otherTopics.length > 0 && (
              <section className="mt-12">
                <h2
                  className="font-display text-lg font-semibold mb-4"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Plaza de Francia
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {otherTopics.map((id) => {
                    const t = messages?.topics?.[id];
                    const s = TOPICS[id][localeKey];
                    return (
                      <a
                        key={id}
                        href={`/${locale}/${s}`}
                        className="rounded-xl p-4 text-sm font-medium transition-colors hover:underline"
                        style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                      >
                        {t?.title || id}
                      </a>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        </article>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqItems.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
    </>
  );
}
