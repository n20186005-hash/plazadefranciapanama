import { useTranslations, useMessages } from 'next-intl';

type StoryBlock = { title: string; text: string };
type KeyDate = { year: string; label: string; text: string };

function renderRich(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary)">$1</strong>')
    .replace(/\n/g, '<br/>');
}

export default function HistoryStorySection() {
  const t = useTranslations('historyStory');
  const messages = useMessages() as any;
  const blocks = (messages?.historyStory?.blocks || []) as StoryBlock[];
  const dates = (messages?.historyStory?.keyDates || []) as KeyDate[];

  if (blocks.length === 0) return null;

  return (
    <section id="history-story" className="section-padding" style={{ background: 'var(--bg-tertiary)' }}>
      <div className="max-w-4xl mx-auto">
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

        <div className="space-y-5">
          {blocks.map((block, i) => (
            <article
              key={i}
              className="p-6 md:p-7 rounded-2xl"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--card-shadow)',
              }}
            >
              <h3
                className="font-display text-xl sm:text-2xl font-semibold mb-3 flex items-center gap-2"
                style={{ color: 'var(--text-primary)' }}
              >
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold shrink-0"
                  style={{ background: 'var(--accent)', color: '#fff' }}
                >
                  {i + 1}
                </span>
                {block.title}
              </h3>
              <p
                className="leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
                dangerouslySetInnerHTML={{ __html: renderRich(block.text) }}
              />
            </article>
          ))}
        </div>

        {dates.length > 0 && (
          <div className="mt-10">
            {t.has('keyDatesTitle') && (
              <h3
                className="text-lg font-bold mb-5"
                style={{ color: 'var(--text-primary)' }}
              >
                {t('keyDatesTitle')}
              </h3>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {dates.map((d, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl"
                  style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                >
                  <span
                    className="block text-sm font-bold tracking-wide uppercase mb-1"
                    style={{ color: 'var(--accent)' }}
                  >
                    {d.year}
                  </span>
                  {d.label && (
                    <span
                      className="inline-block text-xs px-2 py-0.5 rounded-full mb-2"
                      style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)' }}
                    >
                      {d.label}
                    </span>
                  )}
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {d.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
