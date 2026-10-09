'use client';

import { useTranslations } from 'next-intl';

export default function AccessNotice() {
  const t = useTranslations('accessNotice');

  return (
    <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-4xl mx-auto">
        <div
          className="rounded-2xl p-6 sm:p-8 border-l-4"
          style={{
            background: 'var(--bg-tertiary)',
            borderColor: '#e0a800',
          }}
          role="alert"
        >
          <div className="flex items-center gap-2 mb-3">
            <span
              className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ background: '#e0a800', color: '#1a1a1a' }}
            >
              {t('badge')}
            </span>
          </div>
          <h2
            className="font-display text-xl sm:text-2xl font-semibold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('heading')}
          </h2>
          <p
            className="text-base leading-relaxed mb-4"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t('body')}
          </p>
          <a
            href={t('linkUrl')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium mb-4 hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            {t('linkLabel')}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
          {t.has('note') && (
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t('note')}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
