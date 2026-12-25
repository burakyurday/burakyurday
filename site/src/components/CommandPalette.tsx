import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Copy,
  Globe,
  Home,
  LayoutGrid,
  Mail,
  Search,
  User,
  X,
} from 'lucide-react';
import {
  DESIGN_WORKS,
  SOFTWARE_PROJECTS,
  type DesignWork,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { NavTab } from '../i18n/translations';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectTab: (tab: NavTab) => void;
  onOpenWork: (work: DesignWork) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectTab,
  onOpenWork,
  onCopyEmail,
}: CommandPaletteProps) {
  const { t, pick, toggleLocale } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const normalized = query.trim().toLocaleLowerCase('tr-TR');

  const navItems: Array<{ id: NavTab; label: string; icon: typeof Home }> = useMemo(
    () => [
      { id: 'home', label: t.nav.home, icon: Home },
      { id: 'work', label: t.nav.work, icon: LayoutGrid },
      { id: 'code', label: t.nav.code, icon: Code2 },
      { id: 'about', label: t.nav.about, icon: User },
      { id: 'contact', label: t.nav.contact, icon: Mail },
    ],
    [t],
  );

  const matchedNav = useMemo(
    () =>
      navItems.filter(
        (n) => !normalized || n.label.toLocaleLowerCase('tr-TR').includes(normalized),
      ),
    [navItems, normalized],
  );

  const matchedWorks = useMemo(
    () =>
      DESIGN_WORKS.filter((w) => {
        if (!normalized) return true;
        const hay =
          `${pick(w.title)} ${pick(w.categoryLabel)} ${w.tools.join(' ')} ${w.year}`.toLocaleLowerCase(
            'tr-TR',
          );
        return hay.includes(normalized);
      }).slice(0, normalized ? 6 : 4),
    [normalized, pick],
  );

  const matchedCode = useMemo(
    () =>
      SOFTWARE_PROJECTS.filter((p) => {
        if (!normalized) return true;
        const hay =
          `${p.name} ${pick(p.tagline)} ${p.stack.join(' ')}`.toLocaleLowerCase(
            'tr-TR',
          );
        return hay.includes(normalized);
      }).slice(0, normalized ? 5 : 3),
    [normalized, pick],
  );

  if (!open) return null;

  const hasResults =
    matchedNav.length > 0 || matchedWorks.length > 0 || matchedCode.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.command.placeholder}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#02081c]/65 px-4 pt-[12vh] backdrop-blur-md"
    >
      <div className="w-full max-w-[560px] overflow-hidden rounded-[22px] border border-white/25 bg-[#08163a]/92 shadow-[0_32px_90px_rgba(2,10,38,0.68)] backdrop-blur-2xl">
        <div className="flex items-center gap-3 border-b border-white/12 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-white/65" strokeWidth={1.7} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.command.placeholder}
            className="w-full bg-transparent text-[14.5px] text-white outline-none placeholder:text-white/55"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.nav.close}
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/75 hover:bg-white/18 hover:text-white"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2.5">
          {!hasResults ? (
            <div className="px-3 py-8 text-center text-[13.5px] text-white/65">
              {t.command.empty}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {matchedNav.length > 0 ? (
                <div>
                  <div className="font-mono-tabular px-2.5 pb-1 text-[10px] uppercase tracking-[0.1em] text-white/50">
                    {t.command.groupNav}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {matchedNav.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectTab(item.id);
                            onClose();
                          }}
                          className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13.5px] text-white/90 transition-colors hover:bg-white/10"
                        >
                          <Icon className="h-4 w-4 text-white/65" strokeWidth={1.6} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {matchedWorks.length > 0 ? (
                <div>
                  <div className="font-mono-tabular px-2.5 pb-1 text-[10px] uppercase tracking-[0.1em] text-white/50">
                    {t.command.groupWorks}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {matchedWorks.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => {
                          onOpenWork(w);
                          onClose();
                        }}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-[13.5px] text-white/92 transition-colors hover:bg-white/10"
                      >
                        <img
                          src={w.image}
                          alt=""
                          className="h-7 w-9 shrink-0 rounded-md border border-white/15 object-cover"
                        />
                        <span className="min-w-0 flex-1 truncate">{pick(w.title)}</span>
                        <span className="font-mono-tabular shrink-0 text-[10.5px] text-white/55">
                          {w.year}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {matchedCode.length > 0 ? (
                <div>
                  <div className="font-mono-tabular px-2.5 pb-1 text-[10px] uppercase tracking-[0.1em] text-white/50">
                    {t.command.groupCode}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {matchedCode.map((p) => (
                      <a
                        key={p.id}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] text-white/92 transition-colors hover:bg-white/10"
                      >
                        <Code2 className="h-4 w-4 shrink-0 text-[#68b5ff]" strokeWidth={1.6} />
                        <span className="min-w-0 flex-1 truncate">{p.name}</span>
                        <span className="font-mono-tabular shrink-0 text-[10.5px] text-white/55">
                          {p.stack[0]}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-55" strokeWidth={1.6} />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}

              <div>
                <div className="font-mono-tabular px-2.5 pb-1 text-[10px] uppercase tracking-[0.1em] text-white/50">
                  {t.command.groupActions}
                </div>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      onCopyEmail();
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13.5px] text-white/88 transition-colors hover:bg-white/10"
                  >
                    <Copy className="h-4 w-4 text-white/65" strokeWidth={1.6} />
                    <span>{t.command.actionCopyEmail}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleLocale();
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13.5px] text-white/88 transition-colors hover:bg-white/10"
                  >
                    <Globe className="h-4 w-4 text-white/65" strokeWidth={1.6} />
                    <span>{t.command.actionSwitchLang}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="font-mono-tabular flex items-center justify-between border-t border-white/10 px-4 py-2 text-[10.5px] text-white/50">
          <span>burakyurday.com.tr</span>
          <span>{t.command.escHint}</span>
        </div>
      </div>
    </div>
  );
}
