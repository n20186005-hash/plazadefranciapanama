import { useTranslations, useMessages } from 'next-intl';
import type { ReactNode } from 'react';

function Strong({ children }: { children: ReactNode }) {
  return (
    <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
      {children}
    </strong>
  );
}

export default function Intro() {
  const t = useTranslations('intro');
  const tOff = useTranslations('officialManagement');
  const seo = useTranslations('seo');
  const a11y = useTranslations('accessibility');
  const messages = useMessages() as any;
  const items: string[] = messages?.intro?.visitGuide?.items || [];
  const alsoKnownAsItems: string[] = messages?.intro?.alsoKnownAs?.items || [];
  const hierarchy: string[] = messages?.seo?.hierarchy || [];

  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto">
        {/* Geographic hierarchy (breadcrumb / 归属层级) */}
        {hierarchy.length > 0 && (
          <nav aria-label={a11y('breadcrumb')} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm mb-6">
            {hierarchy.map((step, i) => (
              <span key={i} className="flex items-center gap-x-2">
                {i > 0 && (
                  <span aria-hidden="true" style={{ color: 'var(--accent)' }}>
                    →
                  </span>
                )}
                <span
                  className={i === 0 ? 'font-medium' : ''}
                  style={{ color: i === 0 ? 'var(--text-primary)' : 'var(--text-muted)' }}
                >
                  {step}
                </span>
              </span>
            ))}
          </nav>
        )}

        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        {/* Semantic equal-name opening paragraph */}
        {seo.has('lead') && (
          <p
            className="text-lg leading-relaxed mb-6"
            style={{ color: 'var(--text-secondary)' }}
          >
            {seo.rich('lead', { b: (chunks) => <Strong>{chunks}</Strong> })}
          </p>
        )}

        <p
          className="text-lg leading-relaxed mb-12"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t('description')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            className="rounded-xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)' }}
          >
            <h3
              className="font-display text-xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('visitGuide.title')}
            </h3>
            <ul className="space-y-3">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-xl p-6 sm:p-8"
            style={{ background: 'var(--bg-tertiary)' }}
          >
            <h3
              className="font-display text-xl font-semibold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t('alsoKnownAs.title')}
            </h3>
            <ul className="space-y-3">
              {alsoKnownAsItems.map((keyword, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{keyword}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-xl border border-[var(--accent)]" style={{ background: 'var(--bg-tertiary)' }}>
          <h2 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
            {tOff('title')}
          </h2>
          <div className="text-base leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-secondary)' }}>
            {tOff('text')}
          </div>
        </div>

        {/* Surrounding semantic cluster */}
        {seo.has('nearby') && (
          <div className="mt-6 p-6 sm:p-8 rounded-xl" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
            <h3 className="font-display text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              {seo('nearbyTitle')}
            </h3>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {seo.rich('nearby', { b: (chunks) => <Strong>{chunks}</Strong> })}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
