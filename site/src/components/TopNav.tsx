import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface TopNavProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function TopNav({ theme, onToggleTheme }: TopNavProps) {
  const { locale, toggleLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#code', label: t.nav.code },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 px-4 pt-4 sm:px-7 sm:pt-5">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="pointer-events-auto group flex items-center gap-2.5 text-left"
          >
            <span
              className="inline-flex h-2.5 w-2.5 rounded-full bg-[var(--cobalt)] shadow-[0_0_12px_var(--cobalt)] transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                Burak Yurday
              </span>
              <span className="mt-1 hidden text-[10.5px] tracking-[0.02em] text-[var(--text-3)] sm:inline">
                {t.nav.subtitle}
              </span>
            </span>
          </a>

          {/* Center Floating Pill Nav (desktop) */}
          <nav
            aria-label="Primary"
            className="pill-surface pointer-events-auto hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-1.5 text-[13px] font-medium text-[var(--text-2)] transition-colors duration-200 hover:bg-[var(--text)]/10 hover:text-[var(--text)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Pills */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href="#work"
              className="pill-surface hidden rounded-full px-3.5 py-2 text-[12px] font-medium text-[var(--text)] transition-colors hover:border-[var(--cobalt)] sm:inline-flex"
            >
              {t.nav.index}
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={t.a11y.toggleTheme}
              title={t.a11y.toggleTheme}
              className="pill-surface inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--text)] transition-transform duration-200 hover:scale-105"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.7} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.7} />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t.nav.languageSwitchLabel}
              className="pill-surface font-mono-tabular inline-flex h-9 cursor-pointer items-center rounded-full px-3 text-[11px] font-medium tracking-[0.06em] text-[var(--text)] transition-colors hover:border-[var(--cobalt)]"
            >
              {locale === 'tr' ? 'EN' : 'TR'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.menu}
              className="pill-surface inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--text)] md:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Curtain Menu */}
      {menuOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)]/94 p-6 backdrop-blur-2xl md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--text)]">
              Burak Yurday
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t.nav.close}
              className="pill-surface inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[var(--text)]"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[var(--rule)] py-3 text-[2.2rem] font-light tracking-[-0.03em] text-[var(--text)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="font-mono-tabular text-[12px] text-[var(--text-3)]">
            {t.nav.subtitle}
          </div>
        </div>
      ) : null}
    </>
  );
}
