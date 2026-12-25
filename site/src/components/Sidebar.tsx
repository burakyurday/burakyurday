import {
  ArrowUpRight,
  Code2,
  Home,
  LayoutGrid,
  Mail,
  User,
  X,
} from 'lucide-react';
import { DESIGN_WORKS, PROFILE, SOFTWARE_PROJECTS } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import type { NavTab } from '../i18n/translations';

export interface SidebarProps {
  activeTab: NavTab;
  mobileOpen: boolean;
  onSelectTab: (tab: NavTab) => void;
  onCloseMobile: () => void;
}

export function BrandMark() {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 40 28"
        className="h-6 w-8 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="14" cy="14" r="9" stroke="#FFFFFF" strokeWidth="2.8" />
        <circle cx="26" cy="14" r="9" stroke="#F5C38B" strokeWidth="2.8" />
      </svg>
      <span className="text-[15px] font-bold tracking-[0.06em] text-white">
        BURAK YURDAY
      </span>
    </span>
  );
}

export function Sidebar({
  activeTab,
  mobileOpen,
  onSelectTab,
  onCloseMobile,
}: SidebarProps) {
  const { t } = useLanguage();

  const navItems: Array<{
    id: NavTab;
    label: string;
    icon: typeof Home;
    badge?: number;
  }> = [
    { id: 'home', label: t.nav.home, icon: Home },
    {
      id: 'work',
      label: t.nav.work,
      icon: LayoutGrid,
      badge: DESIGN_WORKS.length,
    },
    {
      id: 'code',
      label: t.nav.code,
      icon: Code2,
      badge: SOFTWARE_PROJECTS.length,
    },
    { id: 'about', label: t.nav.about, icon: User },
    { id: 'contact', label: t.nav.contact, icon: Mail },
  ];

  const externalLinks = [
    { label: 'Mutfak Ajans', href: PROFILE.links.agency },
    { label: 'Behance', href: PROFILE.links.behance },
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
  ];

  const content = (
    <>
      <div className="flex items-center justify-between px-2.5 pb-6 pt-1">
        <button
          type="button"
          onClick={() => {
            onSelectTab('home');
            onCloseMobile();
          }}
          className="cursor-pointer rounded-xl text-left focus-visible:outline-offset-4"
        >
          <BrandMark />
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t.nav.close}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/85 transition-colors hover:bg-white/20 lg:hidden"
        >
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>

      <nav aria-label="Primary" className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`flex w-full cursor-pointer items-center gap-3 rounded-[13px] border px-3.5 py-2.5 text-left text-[14px] font-medium transition-all duration-200 ${
                isActive
                  ? 'nav-item-active border-white/30 text-white'
                  : 'border-transparent text-white/78 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon
                className={`h-[18px] w-[18px] shrink-0 ${isActive ? 'opacity-100' : 'opacity-78'}`}
                strokeWidth={1.6}
              />
              <span>{item.label}</span>
              {typeof item.badge === 'number' ? (
                <span className="font-mono-tabular ml-auto rounded-full bg-white/12 px-2 py-0.5 text-[10px] text-white/90">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="font-mono-tabular mt-6 px-3 pb-2 text-[10.5px] uppercase tracking-[0.1em] text-white/55">
        {t.nav.linksSection}
      </div>

      <div className="flex flex-col gap-0.5">
        {externalLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-[12px] px-3.5 py-2 text-[13.5px] font-medium text-white/75 transition-colors duration-200 hover:bg-white/10 hover:text-white"
          >
            <span>{link.label}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 opacity-55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              strokeWidth={1.6}
            />
          </a>
        ))}
      </div>

      <div className="flex-1" />

      <button
        type="button"
        onClick={() => {
          onSelectTab('about');
          onCloseMobile();
        }}
        className="mt-4 flex w-full cursor-pointer items-center gap-2.5 border-t border-white/12 px-2.5 pt-3.5 pb-1 text-left transition-opacity hover:opacity-95"
      >
        <div className="relative shrink-0">
          <img
            src={PROFILE.portrait}
            alt={PROFILE.shortName}
            className="h-9 w-9 rounded-full border border-white/28 object-cover"
          />
          <span
            className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border border-[#082470] bg-[var(--green)] shadow-[0_0_8px_rgba(74,222,157,0.8)]"
            aria-hidden="true"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-white">
            {PROFILE.shortName}
          </div>
          <div className="truncate text-[11px] text-white/65">
            {t.nav.available}
          </div>
        </div>
      </button>
    </>
  );

  return (
    <>
      {/* Desktop persistent floating frosted glass sidebar */}
      <aside className="glass-sidebar hidden h-full w-[248px] shrink-0 flex-col overflow-y-auto rounded-[22px] p-3.5 lg:flex">
        {content}
      </aside>

      {/* Mobile backdrop & slide-over drawer */}
      <div
        onClick={onCloseMobile}
        className={`fixed inset-0 z-40 bg-[#02081c]/60 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden="true"
      />
      <aside
        aria-hidden={!mobileOpen}
        className={`glass-sidebar fixed top-2.5 bottom-2.5 left-2.5 z-50 flex w-[268px] flex-col overflow-y-auto rounded-[22px] p-3.5 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-[calc(100%+20px)]'
        }`}
      >
        {content}
      </aside>
    </>
  );
}
