import { useFormatter, useTranslations } from 'next-intl';
import { ATTRACTION } from '@/lib/site';

function Stars({ count, label }: { count: number; label: string }) {
  const full = Math.round(count);
  return (
    <div className="flex gap-1" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill={i <= full ? '#f0b429' : 'var(--border-color)'}
          stroke="none"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const t = useTranslations('reviews');
  const a11y = useTranslations('accessibility');
  const format = useFormatter();
  const mapsUrl = ATTRACTION.mapsShareUrl;
  const rating = ATTRACTION.googleRating;
  const reviewCount = format.number(ATTRACTION.googleReviewCount);

  return (
    <section id="reviews" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        <p
          className="text-sm leading-relaxed mb-8 max-w-2xl"
          style={{ color: 'var(--text-muted)' }}
        >
          {t('declaration')}
        </p>

        <div
          className="rounded-2xl p-8 sm:p-10 flex flex-col items-center text-center"
          style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
        >
          <Stars count={rating} label={a11y('rating', { count: format.number(rating) })} />
          <p className="mt-3 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            {format.number(rating)}
            <span className="text-base font-normal" style={{ color: 'var(--text-muted)' }}>
              {' '}/ 5
            </span>
          </p>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {reviewCount} · Google Maps
          </p>
        </div>

        <div className="flex justify-center mt-8">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
            style={{
              color: 'var(--accent)',
              border: '1px solid var(--accent)',
            }}
          >
            <span>{t('moreReviews')}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="group-hover:translate-x-1 transition-transform"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
