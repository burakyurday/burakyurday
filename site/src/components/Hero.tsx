import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/Primitives';

function RegistrationCrosshair({ className }: { className: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={['pointer-events-none select-none', className].join(' ')}
    >
      <line
        x1="7"
        y1="0"
        x2="7"
        y2="14"
        stroke="var(--color-obsidian-border-strong)"
        strokeWidth="1"
      />
      <line
        x1="0"
        y1="7"
        x2="14"
        y2="7"
        stroke="var(--color-obsidian-border-strong)"
        strokeWidth="1"
      />
      <circle
        cx="7"
        cy="7"
        r="2.5"
        stroke="var(--color-obsidian-border-strong)"
        strokeWidth="1"
      />
    </svg>
  );
}

const DESKTOP_CHIP_POSITIONS = [
  'top-2 left-1',
  'top-8 right-1',
  'bottom-8 left-1',
  'bottom-2 right-1',
] as const;

export function Hero() {
  const { t } = useLanguage();

  const socialLinks = [
    { label: 'Behance', href: PROFILE.links.behance },
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'Mutfak Ajans', href: PROFILE.links.agency },
  ];

  return (
    <section
      id="hero"
      className="pt-4 pb-12 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20"
    >
      <div className="mx-auto max-w-[1280px] px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-clip rounded-[var(--radius-panel)] border border-[var(--color-obsidian-border)] bg-[var(--color-obsidian)] text-[var(--color-obsidian-text)]">
          {/* 4 Reprographer corner registration marks */}
          <RegistrationCrosshair className="absolute top-4 left-4 hidden sm:block" />
          <RegistrationCrosshair className="absolute top-4 right-4 hidden sm:block" />
          <RegistrationCrosshair className="absolute bottom-4 left-4 hidden sm:block" />
          <RegistrationCrosshair className="absolute right-4 bottom-4 hidden sm:block" />

          {/* Main Asymmetric Grid */}
          <div className="px-5 pt-9 pb-8 sm:px-10 sm:pt-12 sm:pb-11 lg:px-14 lg:pt-16 lg:pb-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
              {/* Left Column: Editorial Headline & Actions */}
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2.5 font-mono-tabular text-xs text-[var(--color-obsidian-secondary)] sm:text-[13px]">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-on-dark)]"
                    aria-hidden="true"
                  />
                  <span>{t.hero.eyebrow}</span>
                </p>

                <h1 className="font-display not-italic mt-5 min-w-0 text-[clamp(2.125rem,5vw,3.875rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[var(--color-obsidian-text)] [overflow-wrap:anywhere]">
                  {t.hero.title}
                </h1>

                <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.65] text-[var(--color-obsidian-secondary)] sm:text-[17px]">
                  {t.hero.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button href="#design" variant="primary" size="lg">
                    <span>{t.hero.primaryCta}</span>
                    <ArrowDownRight
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Button>
                  <Button href="#contact" variant="obsidian" size="lg">
                    {t.hero.secondaryCta}
                  </Button>
                </div>

                {/* Quiet External Links Row */}
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[var(--color-obsidian-border)] pt-6">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-medium text-[var(--color-obsidian-muted)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-[var(--color-obsidian-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Column: Framed Portrait + Geometric Orbital Rings */}
              <div className="flex min-w-0 flex-col items-center">
                <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px] sm:px-6 sm:py-6">
                  {/* Thin geometric orbital rings (zero blur/glow) */}
                  <svg
                    viewBox="0 0 420 420"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden h-full w-full select-none sm:block"
                  >
                    <circle
                      cx="210"
                      cy="210"
                      r="202"
                      stroke="var(--color-obsidian-border)"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                    />
                    <circle
                      cx="210"
                      cy="210"
                      r="176"
                      stroke="var(--color-obsidian-border-strong)"
                      strokeWidth="1"
                    />
                    {/* Axis registration ticks */}
                    <line
                      x1="210"
                      y1="2"
                      x2="210"
                      y2="14"
                      stroke="var(--color-accent-on-dark)"
                      strokeWidth="1.25"
                    />
                    <line
                      x1="210"
                      y1="406"
                      x2="210"
                      y2="418"
                      stroke="var(--color-accent-on-dark)"
                      strokeWidth="1.25"
                    />
                    <line
                      x1="2"
                      y1="210"
                      x2="14"
                      y2="210"
                      stroke="var(--color-obsidian-border-strong)"
                      strokeWidth="1"
                    />
                    <line
                      x1="406"
                      y1="210"
                      x2="418"
                      y2="210"
                      stroke="var(--color-obsidian-border-strong)"
                      strokeWidth="1"
                    />
                    {/* Small orbital registration nodes */}
                    <circle
                      cx="210"
                      cy="34"
                      r="3"
                      fill="var(--color-obsidian)"
                      stroke="var(--color-accent-on-dark)"
                      strokeWidth="1.25"
                    />
                    <circle
                      cx="386"
                      cy="210"
                      r="2.5"
                      fill="var(--color-obsidian)"
                      stroke="var(--color-obsidian-border-strong)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Portrait Container */}
                  <div className="relative mx-auto aspect-square w-full max-w-[380px] overflow-clip rounded-[var(--radius-panel)] border border-[var(--color-obsidian-border-strong)] bg-[var(--color-obsidian-2)] sm:max-w-[336px]">
                    <img
                      src="/images/burak-avatar.png"
                      alt={t.hero.avatarAlt}
                      width={1024}
                      height={1024}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* 4 Quiet Discipline Chips on Orbital Perimeter (sm+) */}
                  {t.hero.chips.map((chip, idx) => (
                    <span
                      key={chip}
                      className={[
                        'font-mono-tabular absolute hidden items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-[var(--color-obsidian-border-strong)] bg-[var(--color-obsidian-2)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--color-obsidian-text)] sm:inline-flex',
                        DESKTOP_CHIP_POSITIONS[idx],
                      ].join(' ')}
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-on-dark)]"
                        aria-hidden="true"
                      />
                      {chip}
                    </span>
                  ))}
                </div>

                {/* Mobile (< sm) Discipline Strip — full text, zero ellipsis at 320px/375px */}
                <div className="mt-4 flex w-full max-w-[380px] flex-wrap justify-center gap-2 sm:hidden">
                  {t.hero.chips.map((chip) => (
                    <span
                      key={chip}
                      className="font-mono-tabular inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] border border-[var(--color-obsidian-border)] bg-[var(--color-obsidian-2)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--color-obsidian-secondary)]"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-on-dark)]"
                        aria-hidden="true"
                      />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Verified Proof Strip */}
          <div
            className="border-t border-[var(--color-obsidian-border)] px-5 py-4 sm:px-10 lg:px-14"
            style={{
              backgroundColor:
                'color-mix(in oklch, var(--color-obsidian-2) 55%, var(--color-obsidian))',
            }}
          >
            <ul className="grid grid-cols-1 gap-y-2.5 gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.hero.proofItems.map((item, index) => (
                <li
                  key={item}
                  className="flex min-w-0 items-center gap-2.5 text-[13px] text-[var(--color-obsidian-secondary)]"
                >
                  <span className="font-mono-tabular shrink-0 text-[11px] font-medium text-[var(--color-accent-on-dark)]">
                    0{index + 1}
                  </span>
                  <span className="min-w-0 leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
