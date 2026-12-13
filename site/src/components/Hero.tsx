import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { useIzmirTime } from '../hooks/useIzmirTime';

export function Hero() {
  const { t } = useLanguage();
  const izmirTime = useIzmirTime(false);

  const externalLinks = [
    { label: 'Behance', href: PROFILE.links.behance },
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'Mutfak Ajans', href: PROFILE.links.agency },
  ];

  return (
    <section
      id="top"
      className="mx-auto max-w-[1400px] px-5 pt-24 pb-14 sm:px-8 sm:pt-32 sm:pb-20 lg:px-12 lg:pt-36"
    >
      {/* Top Quiet Metadata Line */}
      <div className="flex items-center justify-between gap-4 border-b border-[var(--rule)] pb-6 text-[12px] text-[var(--ink-3)] sm:pb-10 sm:text-[13px]">
        <p className="font-mono-tabular whitespace-nowrap">
          {t.hero.locationLabel} · TRT {izmirTime}
        </p>
        <p className="hidden whitespace-nowrap min-[420px]:block">
          {t.hero.roleMeta}
        </p>
      </div>

      {/* Monumental Switzer Headline */}
      <h1 className="mt-8 text-[clamp(2.55rem,8.3vw,7.25rem)] font-medium leading-[1.05] tracking-[-0.042em] text-[var(--ink)] sm:mt-12 sm:leading-[0.95]">
        <span className="block">{t.hero.line1}</span>
        <span className="block">
          {t.hero.line2}
          <span className="text-[var(--accent)]">.</span>
        </span>
      </h1>

      {/* Hairline-Separated 12-Column Swiss Statement Band */}
      <div className="mt-10 grid grid-cols-1 items-start gap-8 border-t border-[var(--rule)] pt-6 sm:mt-14 sm:pt-8 md:grid-cols-12 md:gap-6">
        <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[var(--ink-2)] sm:text-[16px] md:col-span-5">
          {t.hero.bio}
        </p>

        <div className="flex flex-col gap-2.5 text-[14px] font-medium text-[var(--ink)] md:col-span-3 md:col-start-7">
          <a href="#work" className="editorial-link whitespace-nowrap">
            <span>{t.hero.jumpWork}</span>
            <span className="text-[var(--ink-3)]" aria-hidden="true">
              ↓
            </span>
          </a>
          <a href="#code" className="editorial-link whitespace-nowrap">
            <span>{t.hero.jumpCode}</span>
            <span className="text-[var(--ink-3)]" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] text-[var(--ink-2)] sm:text-[14px] md:col-span-3 md:col-start-10 md:grid-cols-1 lg:grid-cols-2 lg:gap-x-4">
          {externalLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link whitespace-nowrap transition-colors duration-[var(--dur-fast)] hover:text-[var(--ink)]"
            >
              <span>{item.label}</span>
              <span className="text-[var(--ink-3)]" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
