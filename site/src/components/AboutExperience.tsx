import { useLanguage } from '../context/LanguageContext';
import {
  CERTIFICATIONS,
  CORE_STACK,
  LANGUAGES_SPOKEN,
  PROFILE,
  TIMELINE_ITEMS,
} from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function AboutExperience() {
  const { t, pick } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <div
        ref={ref}
        data-visible={visible}
        className="reveal-block grid grid-cols-1 gap-12 border-t border-[var(--rule)] pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left Column: Archival Portrait & Mutfak Ajans Practice Note */}
        <div className="min-w-0 lg:col-span-4">
          <h2
            id="about-heading"
            className="mb-6 text-[13px] font-medium tracking-[-0.01em] text-[var(--ink-3)]"
          >
            {t.about.heading}
          </h2>

          <figure className="w-full max-w-[260px] sm:max-w-[300px]">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[var(--mat)]">
              <img
                src={PROFILE.portrait}
                alt={t.about.portraitAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top grayscale-[18%] contrast-[1.03]"
              />
            </div>
          </figure>

          <div className="mt-6 max-w-[300px] border-t border-[var(--rule)] pt-5">
            <p className="font-mono-tabular text-[11px] text-[var(--ink-3)]">
              {t.about.practiceTitle}
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-2)]">
              {t.about.agencyNote}
            </p>
            <div className="mt-3.5">
              <a
                href={PROFILE.links.agency}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-mono-tabular text-[13px] text-[var(--ink)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--accent)]"
              >
                <span>{t.about.agencyLinkLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Newsreader Editorial Bio, Timeline Ledger & 3-Col Typographic Ledger */}
        <div className="min-w-0 lg:col-span-8">
          <p className="font-editorial max-w-[40ch] text-[clamp(1.3rem,2.35vw,1.9rem)] leading-[1.42] tracking-[-0.015em] text-[var(--ink)]">
            {t.about.editorialBio}
          </p>

          {/* Experience, Education & Volunteer Ledger */}
          <div className="mt-12 sm:mt-16">
            <h3 className="font-mono-tabular pb-4 text-[12px] text-[var(--ink-3)]">
              {t.about.experienceTitle}
            </h3>

            <ol className="border-t border-[var(--rule)]">
              {TIMELINE_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-1 gap-2 border-b border-[var(--rule)] py-6 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-8"
                >
                  <span className="font-mono-tabular pt-0.5 text-[12px] text-[var(--ink-3)]">
                    {pick(item.period)}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[16px] font-medium tracking-[-0.015em] text-[var(--ink)]">
                        {pick(item.role)}
                      </span>
                      <span
                        className="text-[14px] text-[var(--ink-3)]"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link text-[15px] text-[var(--ink)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--accent)]"
                        >
                          <span>{item.organization}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span className="text-[15px] text-[var(--ink-2)]">
                          {item.organization}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.6] text-[var(--ink-2)]">
                      {pick(item.summary)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Bottom 3-Column Typographic Ledger */}
          <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-14 sm:grid-cols-3">
            {/* Col 1: Core Stack */}
            <div className="min-w-0">
              <h3 className="font-mono-tabular border-b border-[var(--rule)] pb-3 text-[12px] text-[var(--ink-3)]">
                {t.about.toolsTitle}
              </h3>
              <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[14px] text-[var(--ink-2)] sm:grid-cols-1 xl:grid-cols-2">
                {CORE_STACK.map((tool) => (
                  <li key={tool} className="min-w-0">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 2: Certifications */}
            <div className="min-w-0">
              <h3 className="font-mono-tabular border-b border-[var(--rule)] pb-3 text-[12px] text-[var(--ink-3)]">
                {t.about.certsTitle}
              </h3>
              <ul className="mt-3.5 space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="min-w-0">
                    <div className="text-[14px] leading-snug text-[var(--ink)]">
                      {pick(cert.title)}
                    </div>
                    <div className="font-mono-tabular mt-0.5 text-[11px] text-[var(--ink-3)]">
                      {cert.issuer} · {pick(cert.date)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Languages */}
            <div className="min-w-0">
              <h3 className="font-mono-tabular border-b border-[var(--rule)] pb-3 text-[12px] text-[var(--ink-3)]">
                {t.about.langsTitle}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {LANGUAGES_SPOKEN.map((language) => (
                  <li
                    key={language.name.en}
                    className="flex items-baseline justify-between gap-3 text-[14px]"
                  >
                    <span className="text-[var(--ink)]">
                      {pick(language.name)}
                    </span>
                    <span className="font-mono-tabular shrink-0 text-[12px] text-[var(--ink-3)]">
                      {pick(language.level)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
