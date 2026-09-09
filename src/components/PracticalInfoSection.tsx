import { useTranslations, useMessages } from 'next-intl';

type PracticalItem = { icon: string; title: string; body: string };

export default function PracticalInfoSection() {
  const t = useTranslations('practical');
  const messages = useMessages() as any;
  const items = (messages?.practical?.items || []) as PracticalItem[];

  if (items.length === 0) return null;

  return (
    <section id="practical" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        {t.has('lead') && (
          <p className="text-sm leading-relaxed max-w-3xl mb-4" style={{ color: 'var(--text-muted)' }}>
            {t('lead')}
          </p>
        )}
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex gap-4 p-5 rounded-xl h-full"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              <span
                className="flex items-center justify-center shrink-0 w-12 h-12 rounded-full text-2xl"
                style={{ background: 'var(--tag-bg)' }}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <div>
                <h3 className="font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {t.has('neutralNote') && (
          <p
            className="mt-6 text-xs leading-relaxed max-w-3xl"
            style={{ color: 'var(--text-muted)' }}
          >
            {t('neutralNote')}
          </p>
        )}
      </div>
    </section>
  );
}
