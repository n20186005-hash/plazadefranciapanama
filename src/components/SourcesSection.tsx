import { useTranslations, useMessages } from 'next-intl';

export default function SourcesSection() {
  const t = useTranslations('sources');
  const messages = useMessages() as any;
  const links = (messages?.sources?.links || []) as Array<{
    name: string;
    type: string;
    url: string;
  }>;

  return (
    <section className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <p className="mb-6 text-sm leading-relaxed max-w-3xl" style={{ color: 'var(--text-muted)' }}>
          {t('lead')}
        </p>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {links.map((link, i) => (
            <li key={i}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-xl p-5 h-full transition-shadow hover:shadow-md"
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <span>
                  <span className="block font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                    {link.name}
                  </span>
                  <span
                    className="inline-block text-xs px-2 py-0.5 rounded-full"
                    style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}
                  >
                    {link.type}
                  </span>
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  className="flex-shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </li>
          ))}
        </ul>

        {t.has('note') && (
          <p
            className="mt-8 text-xs leading-relaxed max-w-3xl"
            style={{ color: 'var(--text-muted)' }}
          >
            {t('note')}
          </p>
        )}
      </div>
    </section>
  );
}
