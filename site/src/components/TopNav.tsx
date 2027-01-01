import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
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
      <header className="fixed top-0 right-0 left-0 z-40 h-[68px] border-b border-[var(--rule)] bg-[var(--nav-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--text)] transition-opacity hover:opacity-75"
          >
            Burak Yurday
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-[var(--text-2)] transition-colors duration-200 hover:text-[var(--text)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={t.a11y.toggleTheme}
              title={t.a11y.toggleTheme}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--rule)] text-[var(--text-2)] transition-colors duration-200 hover:border-[var(--rule-strong)] hover:text-[var(--text)]"
            >
              {theme === 'dark' ? (
                <Sun size={17} weight="light" />
              ) : (
                <Moon size={17} weight="light" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t.nav.languageSwitchLabel}
              className="font-mono-tabular inline-flex h-10 cursor-pointer items-center rounded-full border border-[var(--rule)] px-3.5 text-[11.5px] font-medium tracking-[0.06em] text-[var(--text-2)] transition-colors duration-200 hover:border-[var(--rule-strong)] hover:text-[var(--text)]"
            >
              {locale === 'tr' ? 'EN' : 'TR'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--rule)] text-[var(--text)] md:hidden"
            >
              {menuOpen ? <X size={18} weight="light" /> : <List size={18} weight="light" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[var(--bg)] px-6 pt-24 pb-10 md:hidden"
          >
            <nav className="flex flex-col">
              {links.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-b border-[var(--rule)] py-5 text-[2rem] font-medium tracking-[-0.03em] text-[var(--text)]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <p className="font-mono-tabular text-[12px] text-[var(--text-3)]">
              burakyurday.com.tr
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
