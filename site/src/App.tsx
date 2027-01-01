import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { DESIGN_WORKS, type DesignWork } from './data/portfolio';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AboutTimeline } from './components/AboutTimeline';
import { FolderProjects } from './components/FolderProjects';
import { IdentityStage } from './components/IdentityStage';
import { KineticHero } from './components/KineticHero';
import { ProjectModal } from './components/ProjectModal';
import { TopNav } from './components/TopNav';
import { WorkIndex } from './components/WorkIndex';

const THEME_KEY = 'burakyurday-theme';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'dark';
}

function PortfolioShell() {
  const { t } = useLanguage();
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [activeWork, setActiveWork] = useState<DesignWork | null>(null);
  const [modalScope, setModalScope] = useState<DesignWork[]>(DESIGN_WORKS);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#161616' : '#f7f7f5');
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }
    const ok = window.matchMedia(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)',
    ).matches;
    if (!ok) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      smoothWheel: true,
      anchors: true,
      allowNestedScroll: true,
      autoRaf: true,
    });
    return () => lenis.destroy();
  }, []);

  const handleOpenWork = useCallback(
    (work: DesignWork, scope?: DesignWork[]) => {
      setModalScope(scope && scope.length ? scope : DESIGN_WORKS);
      setActiveWork(work);
    },
    [],
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="matte-grain" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--cta-bg)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[var(--cta-ink)]"
      >
        {t.a11y.skipToContent}
      </a>

      <TopNav
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
      />

      <main id="main-content">
        <KineticHero />
        <IdentityStage />
        <WorkIndex onOpenWork={handleOpenWork} />
        <FolderProjects />
        <AboutTimeline />
      </main>

      <ProjectModal
        works={modalScope}
        activeWork={activeWork}
        onSelectWork={(w) => setActiveWork(w)}
        onClose={() => setActiveWork(null)}
      />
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
