import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { DesignGallery } from './components/DesignGallery';
import { EngineeringShowcase } from './components/EngineeringShowcase';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { HairlineStage } from './components/HairlineStage';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ServicesBento } from './components/ServicesBento';

function PortfolioShell() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-[var(--color-accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--color-on-accent)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-focus)]"
      >
        {t.a11y.skipToContent}
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <DesignGallery />
        <EngineeringShowcase />
        <ServicesBento />
        <HairlineStage />
        <ExperienceTimeline />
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
