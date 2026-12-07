'use client';

import { useParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter, routing } from '@/i18n/routing';
import { useState, useRef, useEffect } from 'react';

const labels: Record<string, string> = {
  zh: '中文',
  en: 'English',
  es: 'Español',
};

export default function LanguageToggle() {
  const locale = useLocale();
  const t = useTranslations('accessibility');
  const pathname = usePathname();
  const router = useRouter();
  const { slug } = useParams<{ slug?: string }>();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSwitch = (loc: string) => {
    setOpen(false);
    if (pathname === '/nearby/[slug]' && slug) {
      router.push({ pathname, params: { slug } }, { locale: loc });
      return;
    }
    if (pathname !== '/nearby/[slug]') router.push(pathname || '/', { locale: loc });
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
        style={{
          background: 'var(--tag-bg)',
          color: 'var(--tag-text)',
        }}
        aria-label={t('switchLanguage')}
        aria-expanded={open}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
        {labels[locale]}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-40 rounded-lg shadow-lg overflow-hidden z-50 flex flex-col"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
        >
          {routing.locales.map((loc) => (
            <button
              key={loc}
              lang={loc}
              onClick={() => handleSwitch(loc)}
              className="w-full text-left px-4 py-2.5 text-sm transition-colors"
              style={{
                color: loc === locale ? 'var(--accent)' : 'var(--text-primary)',
                fontWeight: loc === locale ? 600 : 400,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {labels[loc]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
