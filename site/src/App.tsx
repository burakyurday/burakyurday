import { useEffect } from 'react';
import Lenis from 'lenis';
import { AboutExperience } from './components/AboutExperience';
import { DesignGallery } from './components/DesignGallery';
import { EngineeringShowcase } from './components/EngineeringShowcase';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function PortfolioShell() {
  const { t } = useLanguage();

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const shouldEnableLenis = window.matchMedia(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)',
    ).matches;

    if (!shouldEnableLenis) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      smoothWheel: true,
      anchors: true,
      allowNestedScroll: true,
      autoRaf: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div className="paper-grain" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[var(--ink)] focus:px-4 focus:py-2.5 focus:text-[13px] focus:font-medium focus:text-[var(--bg)]"
      >
        {t.a11y.skipToContent}
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <DesignGallery />
        <EngineeringShowcase />
        <AboutExperience />
      </main>

      <Footer />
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
