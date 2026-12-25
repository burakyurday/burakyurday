import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function IdentityStage() {
  const { t } = useLanguage();

  return (
    <section
      id="about-stage"
      className="relative flex min-h-[92dvh] w-full flex-col justify-between overflow-hidden border-t border-[var(--rule)] px-5 pt-20 pb-8 sm:px-8 lg:px-12"
    >
      {/* Electric Cobalt Volumetric Stage Glow (ADRIANUS / FOCUSLAB homage) */}
      <div
        aria-hidden="true"
        className="cobalt-stage-glow pointer-events-none absolute inset-0"
      />

      {/* Top micro eyebrow */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[var(--text-3)]">
          {t.identity.eyebrow}
        </div>
      </div>

      {/* Center Layered Stage: Giant Display Type BEHIND Seamlessly Masked Studio Portrait */}
      <div className="relative mx-auto my-8 flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center lg:my-0">
        {/* Background Giant Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none flex w-full flex-col items-center justify-center leading-[0.84] font-bold tracking-[-0.045em] select-none"
        >
          <span className="text-[clamp(3.8rem,15vw,13.5rem)] text-[var(--cobalt)] opacity-85">
            {t.identity.bgTop}
          </span>
          <span className="-mt-[0.06em] text-[clamp(3.4rem,13.5vw,12rem)] text-[var(--text)] opacity-[0.12]">
            {t.identity.bgBottom}
          </span>
        </div>

        {/* Burak's real dark-studio portrait seamlessly melting into the canvas */}
        <div className="pointer-events-none relative -mt-[5.2rem] w-[min(78vw,380px)] sm:-mt-[7.5rem] lg:absolute lg:bottom-[-2rem] lg:left-1/2 lg:mt-0 lg:w-[440px] lg:-translate-x-1/2">
          <img
            src={PROFILE.portrait}
            alt={PROFILE.name}
            loading="lazy"
            className="portrait-stage-mask portrait-blend block w-full object-cover"
          />
        </div>

        {/* Left floating statement (ADRIANUS left anchor) */}
        <div className="relative z-20 mt-6 w-full max-w-[340px] text-center lg:absolute lg:top-1/2 lg:left-0 lg:mt-0 lg:-translate-y-1/2 lg:text-left">
          <p className="m-0 text-[14.5px] leading-[1.68] text-[var(--text-2)]">
            {t.identity.statement}
          </p>
        </div>

        {/* Right floating Focuslab-style pill CTA cluster */}
        <div className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-3 lg:absolute lg:right-0 lg:bottom-10 lg:mt-0 lg:flex-col lg:items-end">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-[var(--cta-bg)] py-2 pr-2 pl-5 text-[13.5px] font-semibold text-[var(--cta-ink)] shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-transform duration-200 active:scale-[0.98]"
          >
            <span>{t.identity.ctaPrimary}</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--cobalt)] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </span>
          </a>

          <a
            href="#code"
            className="pill-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium text-[var(--text)] transition-colors hover:border-[var(--cobalt)]"
          >
            {t.identity.ctaSecondary}
          </a>
        </div>
      </div>

      {/* Bottom 4 edge-pinned discipline tags (ADRIANUS homage) */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-3 border-t border-[var(--rule)] pt-5 text-[12.5px] font-medium text-[var(--text-2)] sm:grid-cols-4">
        {t.identity.disciplines.map((item, idx) => (
          <span
            key={item}
            className={
              idx === 0
                ? 'text-left'
                : idx === 3
                  ? 'sm:text-right'
                  : 'sm:text-center'
            }
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
