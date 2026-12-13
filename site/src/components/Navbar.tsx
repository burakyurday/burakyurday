import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { useLanguage, type Locale } from '../context/LanguageContext';

interface NavDestination {
  id: string;
  href: string;
  label: string;
}

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [curtainEntered, setCurtainEntered] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const links: NavDestination[] = [
    { id: 'work', href: '#work', label: t.nav.work },
    { id: 'code', href: '#code', label: t.nav.code },
    { id: 'about', href: '#about', label: t.nav.about },
    { id: 'contact', href: '#contact', label: t.nav.contact },
  ];

  const externalLinks = [
    { label: 'Behance', href: PROFILE.links.behance },
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'Mutfak Ajans', href: PROFILE.links.agency },
  ];

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      setCurtainEntered(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frameId = window.requestAnimationFrame(() => {
      setCurtainEntered(true);
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      menuButtonRef.current?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const handleSelectLocale = (next: Locale) => {
    setLocale(next);
  };

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color] duration-300 ease-[var(--ease-expo)]',
          scrolled
            ? 'border-[var(--rule)] backdrop-blur-md'
            : 'border-transparent',
        ].join(' ')}
        style={{
          backgroundColor: scrolled
            ? 'color-mix(in oklch, var(--bg) 92%, transparent)'
            : 'transparent',
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            className="whitespace-nowrap text-[15px] font-medium tracking-[-0.02em] text-[var(--ink)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--accent)]"
          >
            {PROFILE.name}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <nav aria-label="Primary" className="flex items-center gap-8">
              {links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="editorial-link whitespace-nowrap text-[14px] text-[var(--ink-2)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--ink)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div
              role="group"
              aria-label={t.nav.languageSwitchLabel}
              className="font-mono-tabular inline-flex items-center gap-1.5 border-l border-[var(--rule)] pl-6 text-[12px]"
            >
              <button
                type="button"
                onClick={() => handleSelectLocale('tr')}
                aria-pressed={locale === 'tr'}
                className={[
                  'cursor-pointer whitespace-nowrap transition-colors duration-[var(--dur-fast)]',
                  locale === 'tr'
                    ? 'font-medium text-[var(--ink)] underline decoration-[var(--ink)] underline-offset-4'
                    : 'text-[var(--ink-3)] hover:text-[var(--ink)]',
                ].join(' ')}
              >
                TR
              </button>
              <span className="select-none text-[var(--ink-3)]" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => handleSelectLocale('en')}
                aria-pressed={locale === 'en'}
                className={[
                  'cursor-pointer whitespace-nowrap transition-colors duration-[var(--dur-fast)]',
                  locale === 'en'
                    ? 'font-medium text-[var(--ink)] underline decoration-[var(--ink)] underline-offset-4'
                    : 'text-[var(--ink-3)] hover:text-[var(--ink)]',
                ].join(' ')}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-4 md:hidden">
            <div
              role="group"
              aria-label={t.nav.languageSwitchLabel}
              className="font-mono-tabular inline-flex items-center gap-1 text-[12px]"
            >
              <button
                type="button"
                onClick={() => handleSelectLocale('tr')}
                aria-pressed={locale === 'tr'}
                className={[
                  'inline-flex min-h-[44px] cursor-pointer items-center px-0.5 whitespace-nowrap transition-colors duration-[var(--dur-fast)]',
                  locale === 'tr'
                    ? 'font-medium text-[var(--ink)] underline decoration-[var(--ink)] underline-offset-4'
                    : 'text-[var(--ink-3)]',
                ].join(' ')}
              >
                TR
              </button>
              <span className="select-none text-[var(--ink-3)]" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => handleSelectLocale('en')}
                aria-pressed={locale === 'en'}
                className={[
                  'inline-flex min-h-[44px] cursor-pointer items-center px-0.5 whitespace-nowrap transition-colors duration-[var(--dur-fast)]',
                  locale === 'en'
                    ? 'font-medium text-[var(--ink)] underline decoration-[var(--ink)] underline-offset-4'
                    : 'text-[var(--ink-3)]',
                ].join(' ')}
              >
                EN
              </button>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-curtain"
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 whitespace-nowrap text-[14px] font-medium text-[var(--ink)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--accent)]"
            >
              {t.nav.menu}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Carbon Curtain */}
      {menuOpen ? (
        <div
          id="mobile-menu-curtain"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex h-[100dvh] flex-col justify-between bg-[var(--footer-bg)] px-6 py-5 text-[var(--footer-ink)] md:hidden"
        >
          {/* Curtain Top Bar */}
          <div className="flex h-11 items-center justify-between border-b border-[var(--footer-rule)] pb-4">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="whitespace-nowrap text-[15px] font-medium tracking-[-0.02em] text-[var(--footer-ink)]"
            >
              {PROFILE.name}
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] cursor-pointer items-center px-1 whitespace-nowrap text-[14px] font-medium text-[var(--footer-ink-2)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--footer-ink)]"
            >
              {t.nav.close}
            </button>
          </div>

          {/* Staggered Switzer Navigation */}
          <nav aria-label="Mobile" className="flex flex-col gap-3 py-8">
            {links.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: `${idx * 30}ms` }}
                className={[
                  'w-fit whitespace-nowrap text-[clamp(2.25rem,11vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--footer-ink)]',
                  'transition-[opacity,transform,color] duration-300 ease-[var(--ease-expo)] hover:text-[var(--footer-accent)]',
                  curtainEntered
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0',
                ].join(' ')}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Curtain Footer: Direct Email + Socials + Locale */}
          <div className="flex flex-col gap-4 border-t border-[var(--footer-rule)] pt-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="w-fit break-all text-[14px] text-[var(--footer-ink)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--footer-accent)]"
            >
              {PROFILE.email}
            </a>

            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 text-[13px] text-[var(--footer-ink-2)]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {externalLinks.map((ext) => (
                  <a
                    key={ext.label}
                    href={ext.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap transition-colors duration-[var(--dur-fast)] hover:text-[var(--footer-ink)]"
                  >
                    {ext.label} ↗
                  </a>
                ))}
              </div>

              <div
                role="group"
                aria-label={t.nav.languageSwitchLabel}
                className="font-mono-tabular inline-flex items-center gap-1.5 text-[12px]"
              >
                <button
                  type="button"
                  onClick={() => handleSelectLocale('tr')}
                  aria-pressed={locale === 'tr'}
                  className={[
                    'cursor-pointer whitespace-nowrap transition-colors duration-[var(--dur-fast)]',
                    locale === 'tr'
                      ? 'font-medium text-[var(--footer-ink)] underline underline-offset-4'
                      : 'text-[var(--footer-ink-3)]',
                  ].join(' ')}
                >
                  TR
                </button>
                <span className="select-none text-[var(--footer-ink-3)]" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectLocale('en')}
                  aria-pressed={locale === 'en'}
                  className={[
                    'cursor-pointer whitespace-nowrap transition-colors duration-[var(--dur-fast)]',
                    locale === 'en'
                      ? 'font-medium text-[var(--footer-ink)] underline underline-offset-4'
                      : 'text-[var(--footer-ink-3)]',
                  ].join(' ')}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
