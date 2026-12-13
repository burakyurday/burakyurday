import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage, type Locale } from '../context/LanguageContext';
import { Button } from './ui/Primitives';

interface NavLinkItem {
  id: string;
  href: string;
  index: string;
  label: string;
}

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: NavLinkItem[] = [
    { id: 'design', href: '#design', index: '01', label: t.nav.design },
    { id: 'engineering', href: '#engineering', index: '02', label: t.nav.engineering },
    { id: 'craft', href: '#craft', index: '03', label: t.nav.craft },
    { id: 'experience', href: '#experience', index: '04', label: t.nav.experience },
  ];

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleSelectLocale = (next: Locale) => {
    setLocale(next);
  };

  const wordmarkBase = PROFILE.mark.endsWith('.')
    ? PROFILE.mark.slice(0, -1)
    : PROFILE.mark;
  const wordmarkHasDot = PROFILE.mark.endsWith('.');

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--color-paper-border)] backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in oklch, var(--color-paper) 90%, transparent)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Left: Wordmark + quiet location */}
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#top"
            className="font-display not-italic shrink-0 whitespace-nowrap text-[20px] font-semibold tracking-[-0.03em] text-[var(--color-ink)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-[var(--color-accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:text-[22px]"
          >
            {wordmarkBase}
            {wordmarkHasDot ? (
              <span className="text-[var(--color-accent)]">.</span>
            ) : null}
          </a>

          <span
            className="hidden items-center gap-2 border-l border-[var(--color-paper-border)] pl-3 sm:inline-flex"
            aria-label={t.nav.locationShort}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-ink-muted)]"
              aria-hidden="true"
            />
            <span className="font-mono-tabular whitespace-nowrap text-xs text-[var(--color-ink-muted)]">
              {t.nav.locationShort}
            </span>
          </span>
        </div>

        {/* Center (md+): N5 Floating hairline pill */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--color-paper-border)] bg-[var(--color-paper-card)] p-1 md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="whitespace-nowrap rounded-[var(--radius-pill)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--color-ink-secondary)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:bg-[var(--color-paper-2)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right (md+): TR | EN segmented toggle + Contact CTA */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <div
            role="group"
            aria-label={t.nav.languageSwitchLabel}
            className="inline-flex items-center rounded-[var(--radius-control)] border border-[var(--color-paper-border)] bg-[var(--color-paper-2)] p-0.5"
          >
            {(['tr', 'en'] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleSelectLocale(code)}
                  aria-pressed={active}
                  className={[
                    'font-mono-tabular h-8 cursor-pointer whitespace-nowrap rounded-[8px] border px-2.5 text-xs font-medium',
                    'transition-[background-color,color,border-color] duration-[var(--dur-fast)] ease-[var(--ease-out)]',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
                    active
                      ? 'border-[var(--color-paper-border)] bg-[var(--color-paper-card)] text-[var(--color-ink)]'
                      : 'border-transparent bg-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]',
                  ].join(' ')}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <Button href="#contact" variant="primary" size="sm">
            {t.nav.contact}
          </Button>
        </div>

        {/* Mobile (< md): Menu toggle */}
        <div className="flex shrink-0 items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-paper-border-strong)] bg-[var(--color-paper-card)] text-[var(--color-ink)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:bg-[var(--color-paper-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile full-width dropdown drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--color-paper-border)] bg-[var(--color-paper-card)] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between gap-3 rounded-[var(--radius-control)] px-3 text-sm font-medium text-[var(--color-ink)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:bg-[var(--color-paper-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
              >
                <span className="whitespace-nowrap">{item.label}</span>
                <span className="font-mono-tabular text-xs text-[var(--color-ink-muted)]">
                  {item.index}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-paper-border)] pt-4">
            <div
              role="group"
              aria-label={t.nav.languageSwitchLabel}
              className="inline-flex items-center rounded-[var(--radius-control)] border border-[var(--color-paper-border)] bg-[var(--color-paper-2)] p-0.5"
            >
              {(['tr', 'en'] as const).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleSelectLocale(code)}
                    aria-pressed={active}
                    className={[
                      'font-mono-tabular h-9 cursor-pointer whitespace-nowrap rounded-[8px] border px-3 text-xs font-medium',
                      'transition-[background-color,color,border-color] duration-[var(--dur-fast)] ease-[var(--ease-out)]',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
                      active
                        ? 'border-[var(--color-paper-border)] bg-[var(--color-paper-card)] text-[var(--color-ink)]'
                        : 'border-transparent bg-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]',
                    ].join(' ')}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <Button
              href="#contact"
              variant="primary"
              size="sm"
              onClick={() => setMobileOpen(false)}
            >
              {t.nav.contact}
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
