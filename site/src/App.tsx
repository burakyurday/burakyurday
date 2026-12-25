import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, Menu, Search } from 'lucide-react';
import { DESIGN_WORKS, PROFILE, type DesignWork } from './data/portfolio';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import type { NavTab } from './i18n/translations';
import { AboutExperience } from './components/AboutExperience';
import { CommandPalette } from './components/CommandPalette';
import { ContactView } from './components/ContactView';
import { DesignGallery } from './components/DesignGallery';
import { EngineeringShowcase } from './components/EngineeringShowcase';
import { HomeDashboard } from './components/HomeDashboard';
import { ProjectModal } from './components/ProjectModal';
import { Sidebar } from './components/Sidebar';

const VALID_TABS: NavTab[] = ['home', 'work', 'code', 'about', 'contact'];

function getTabFromHash(): NavTab {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').trim().toLowerCase();
  if (VALID_TABS.includes(raw as NavTab)) return raw as NavTab;
  return 'home';
}

function PortfolioShell() {
  const { locale, toggleLocale, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<NavTab>(getTabFromHash);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeWork, setActiveWork] = useState<DesignWork | null>(null);
  const [modalScope, setModalScope] = useState<DesignWork[]>(DESIGN_WORKS);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const stageScrollRef = useRef<HTMLElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.clearTimeout((showToast as unknown as { _t?: number })._t);
    (showToast as unknown as { _t?: number })._t = window.setTimeout(() => {
      setToastMsg('');
    }, 2600);
  }, []);

  const handleSelectTab = useCallback((tab: NavTab) => {
    setActiveTab(tab);
    window.history.replaceState(null, '', tab === 'home' ? '#' : `#${tab}`);
    stageScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenWork = useCallback(
    (work: DesignWork, scope?: DesignWork[]) => {
      setModalScope(scope && scope.length ? scope : DESIGN_WORKS);
      setActiveWork(work);
    },
    [],
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      showToast(t.contact.copied + ': ' + PROFILE.email);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      showToast(PROFILE.email);
    }
  }, [showToast, t.contact.copied]);

  useEffect(() => {
    const onHash = () => setActiveTab(getTabFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (activeTab === 'home') {
          const el = document.getElementById('home-command-input');
          if (el) {
            el.focus();
            return;
          }
        }
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTab]);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden">
      {/* Full-bleed atmospheric cobalt sky & sunlit golden clouds */}
      <div className="sky-backdrop" aria-hidden="true" />
      <div className="sky-scrim" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[#062572]"
      >
        {t.a11y.skipToContent}
      </a>

      {/* App Shell: Left Glass Sidebar + Scrollable Stage */}
      <div className="relative z-10 flex h-full w-full gap-4 p-0 lg:p-3.5">
        <Sidebar
          activeTab={activeTab}
          mobileOpen={mobileOpen}
          onSelectTab={handleSelectTab}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-none lg:rounded-[22px]">
          {/* Floating top-right circular utility buttons (matching reference screenshot) */}
          <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex items-center justify-between lg:left-auto">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menu}
              className="circle-btn pointer-events-auto lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <div className="pointer-events-auto ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label={t.nav.search}
                title={t.nav.search}
                className="circle-btn"
              >
                <Search className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={t.nav.copyEmail}
                title={PROFILE.email}
                className="circle-btn"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--green)]" strokeWidth={1.9} />
                ) : (
                  <Copy className="h-4 w-4" strokeWidth={1.6} />
                )}
              </button>

              <button
                type="button"
                onClick={toggleLocale}
                aria-label={t.nav.languageSwitchLabel}
                className="circle-btn font-mono-tabular w-auto px-3 text-[11px] font-medium tracking-[0.06em]"
              >
                {locale === 'tr' ? 'EN' : 'TR'}
              </button>
            </div>
          </div>

          <main
            id="main-content"
            ref={stageScrollRef}
            className="h-full w-full overflow-x-hidden overflow-y-auto"
          >
            {activeTab === 'home' ? (
              <HomeDashboard
                onSelectTab={handleSelectTab}
                onOpenWork={(w) => handleOpenWork(w, DESIGN_WORKS)}
                onCopyEmail={handleCopyEmail}
              />
            ) : null}
            {activeTab === 'work' ? (
              <DesignGallery onOpenWork={handleOpenWork} />
            ) : null}
            {activeTab === 'code' ? <EngineeringShowcase /> : null}
            {activeTab === 'about' ? <AboutExperience /> : null}
            {activeTab === 'contact' ? (
              <ContactView copied={copied} onCopyEmail={handleCopyEmail} />
            ) : null}
          </main>
        </div>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectTab={handleSelectTab}
        onOpenWork={(w) => handleOpenWork(w, DESIGN_WORKS)}
        onCopyEmail={handleCopyEmail}
      />

      <ProjectModal
        works={modalScope}
        activeWork={activeWork}
        onSelectWork={(w) => setActiveWork(w)}
        onClose={() => setActiveWork(null)}
      />

      {/* Toast feedback */}
      {toastMsg ? (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-50 rounded-xl border border-white/25 border-l-[3px] border-l-[var(--green)] bg-[#0a1c48]/94 px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_14px_36px_rgba(2,10,38,0.5)] backdrop-blur-xl"
        >
          {toastMsg}
        </div>
      ) : null}
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}

export default App;
