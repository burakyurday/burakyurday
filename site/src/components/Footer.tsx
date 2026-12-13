import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolio';
import { Button, type ButtonState } from './ui/Primitives';

const IZMIR_CLOCK_FORMATTER = new Intl.DateTimeFormat('tr-TR', {
  timeZone: 'Europe/Istanbul',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

function formatIzmirTime(): string {
  return IZMIR_CLOCK_FORMATTER.format(new Date());
}

const FOOTER_LINKS = [
  { label: 'Behance', href: PROFILE.links.behance },
  { label: 'GitHub', href: PROFILE.links.github },
  { label: 'LinkedIn', href: PROFILE.links.linkedin },
  { label: 'Mutfak Ajans', href: PROFILE.links.agency },
] as const;

export function Footer() {
  const { locale, setLocale, t, pick } = useLanguage();
  const [copyState, setCopyState] = useState<ButtonState>('idle');
  const [izmirTime, setIzmirTime] = useState<string>(() => formatIzmirTime());
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIzmirTime(formatIzmirTime());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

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

    let copied = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    setCopyState(copied ? 'success' : 'error');
    resetTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      resetTimerRef.current = null;
    }, 2400);
  }

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-[var(--color-obsidian-border)] bg-[var(--color-obsidian)] text-[var(--color-obsidian-text)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-10 pt-20 sm:px-6 sm:pb-12 sm:pt-24 lg:px-8 lg:pt-28">
        {/* Statement Lead */}
        <div className="max-w-4xl">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="font-mono-tabular text-[13px] font-medium text-[var(--color-accent-on-dark)]">
              05 /
            </span>
            <span className="font-mono-tabular text-[13px] text-[var(--color-obsidian-muted)]">
              {t.footer.eyebrow}
            </span>
          </div>

          <h2 className="font-display not-italic max-w-[15ch] text-[clamp(2.25rem,6.5vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--color-obsidian-text)] [overflow-wrap:anywhere]">
            {t.footer.statement}
          </h2>

          <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.65] text-[var(--color-obsidian-secondary)] sm:text-lg">
            {t.footer.subtext}
          </p>

          {/* Direct Contact Action Bar */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              variant="primary"
              size="lg"
              href={`mailto:${PROFILE.email}`}
              className="w-full sm:w-auto"
            >
              <Mail
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{t.footer.sendEmail}</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>

            <Button
              variant="obsidian"
              size="lg"
              state={copyState}
              onClick={handleCopyEmail}
              ariaLabel={`${t.footer.copyEmail}: ${PROFILE.email}`}
              className="w-full px-3.5 sm:w-auto sm:px-6"
            >
              {copyState === 'idle' ? (
                <>
                  <Copy
                    className="h-4 w-4 shrink-0 text-[var(--color-obsidian-muted)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono-tabular text-xs sm:text-sm">
                    {PROFILE.email}
                  </span>
                </>
              ) : copyState === 'success' ? (
                <span>{t.footer.copied}</span>
              ) : (
                <span>{t.footer.copyFailed}</span>
              )}
            </Button>

            <span role="status" aria-live="polite" className="sr-only">
              {copyState === 'success'
                ? `${t.footer.copied}: ${PROFILE.email}`
                : copyState === 'error'
                  ? t.footer.copyFailed
                  : ''}
            </span>
          </div>
        </div>

        {/* Bottom Links, İzmir Live Clock & Locale Mirror */}
        <div className="mt-16 border-t border-[var(--color-obsidian-border)] pt-8 sm:mt-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <nav aria-label={t.footer.linksLabel} className="min-w-0">
              <p className="font-mono-tabular text-xs text-[var(--color-obsidian-muted)]">
                {t.footer.linksLabel}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2.5">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-[var(--color-obsidian-secondary)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-[var(--color-obsidian-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--color-obsidian-muted)] transition-[color,transform] duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent-on-dark)]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <div>
                <p className="font-mono-tabular text-[11px] text-[var(--color-obsidian-muted)]">
                  {t.footer.localTimeLabel}
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <time
                    dateTime={izmirTime}
                    className="font-mono-tabular text-sm font-medium text-[var(--color-obsidian-text)]"
                  >
                    {izmirTime}
                  </time>
                  <span className="font-mono-tabular text-[11px] text-[var(--color-obsidian-muted)]">
                    TRT
                  </span>
                </div>
              </div>

              <div
                role="group"
                aria-label={t.nav.languageSwitchLabel}
                className="inline-flex items-center rounded-[var(--radius-control)] border border-[var(--color-obsidian-border)] bg-[var(--color-obsidian-2)] p-1"
              >
                {(['tr', 'en'] as const).map((code) => {
                  const active = locale === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      aria-pressed={active}
                      className={[
                        'font-mono-tabular cursor-pointer whitespace-nowrap rounded-[7px] px-2.5 py-1 text-xs font-medium uppercase transition-[background-color,color] duration-[var(--dur-fast)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
                        active
                          ? 'bg-[var(--color-obsidian-text)] text-[var(--color-obsidian)]'
                          : 'text-[var(--color-obsidian-secondary)] hover:text-[var(--color-obsidian-text)]',
                      ].join(' ')}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[var(--color-obsidian-border)] pt-6 text-xs text-[var(--color-obsidian-muted)] sm:flex-row sm:items-center sm:justify-between">
            <span>{t.footer.copyright}</span>
            <span className="font-mono-tabular">
              {PROFILE.mark} · {pick(PROFILE.location)}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
