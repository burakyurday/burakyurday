import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolio';
import { useIzmirTime } from '../hooks/useIzmirTime';

const FOOTER_LINKS = [
  { label: 'Behance', href: PROFILE.links.behance },
  { label: 'GitHub', href: PROFILE.links.github },
  { label: 'LinkedIn', href: PROFILE.links.linkedin },
  { label: 'Mutfak Ajans', href: PROFILE.links.agency },
] as const;

export function Footer() {
  const { locale, setLocale, t } = useLanguage();
  const izmirTime = useIzmirTime(true);
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    let ok = false;

    if (
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 2200);
    }
  }

  return (
    <footer
      id="contact"
      className="scroll-mt-20 mt-12 bg-[var(--footer-bg)] pb-10 pt-20 text-[var(--footer-ink)] sm:mt-16 sm:pb-12 sm:pt-28 lg:pt-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Oversized Switzer Display Invitation */}
        <h2 className="max-w-[15ch] text-[clamp(2.2rem,6.4vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.038em] text-[var(--footer-ink)]">
          {t.footer.statement}
        </h2>

        {/* Direct Contact Bar */}
        <div className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-4 sm:mt-14">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label={`${t.footer.emailLabel}: ${PROFILE.email}`}
            className="break-all border-b border-[var(--footer-rule)] pb-1 text-[clamp(1.05rem,2.4vw,1.65rem)] tracking-[-0.015em] text-[var(--footer-ink)] transition-colors duration-[var(--dur-fast)] hover:border-[var(--footer-accent)] hover:text-[var(--footer-accent)] sm:break-normal"
          >
            {PROFILE.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={`${t.footer.copy}: ${PROFILE.email}`}
            className="font-mono-tabular cursor-pointer whitespace-nowrap rounded-[2px] border border-[var(--footer-rule)] px-3 py-1.5 text-[12px] text-[var(--footer-ink-2)] transition-colors duration-[var(--dur-fast)] hover:border-[var(--footer-ink)] hover:text-[var(--footer-ink)]"
          >
            {copied ? t.footer.copied : t.footer.copy}
          </button>

          <span role="status" aria-live="polite" className="sr-only">
            {copied ? `${t.footer.copied}: ${PROFILE.email}` : ''}
          </span>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-16 flex flex-col gap-6 border-t border-[var(--footer-rule)] pt-8 text-[13px] text-[var(--footer-ink-2)] sm:mt-24 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label="External profiles"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link whitespace-nowrap text-[var(--footer-ink-2)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--footer-ink)]"
              >
                <span>{link.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="font-mono-tabular whitespace-nowrap text-[12px] text-[var(--footer-ink-2)]">
              {t.footer.localTime} ·{' '}
              <time dateTime={izmirTime}>{izmirTime}</time> TRT
            </span>

            <div
              role="group"
              aria-label={t.nav.languageSwitchLabel}
              className="font-mono-tabular inline-flex items-center gap-1.5 text-[12px]"
            >
              <button
                type="button"
                onClick={() => setLocale('tr')}
                aria-pressed={locale === 'tr'}
                className={[
                  'cursor-pointer px-0.5 py-0.5 transition-colors duration-[var(--dur-fast)]',
                  locale === 'tr'
                    ? 'border-b border-[var(--footer-ink)] text-[var(--footer-ink)]'
                    : 'text-[var(--footer-ink-3)] hover:text-[var(--footer-ink)]',
                ].join(' ')}
              >
                TR
              </button>
              <span
                className="text-[var(--footer-ink-3)]"
                aria-hidden="true"
              >
                /
              </span>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={[
                  'cursor-pointer px-0.5 py-0.5 transition-colors duration-[var(--dur-fast)]',
                  locale === 'en'
                    ? 'border-b border-[var(--footer-ink)] text-[var(--footer-ink)]'
                    : 'text-[var(--footer-ink-3)] hover:text-[var(--footer-ink)]',
                ].join(' ')}
              >
                EN
              </button>
            </div>

            <span className="whitespace-nowrap text-[var(--footer-ink-3)]">
              {t.footer.rights}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
