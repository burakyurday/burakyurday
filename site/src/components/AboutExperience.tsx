import { ArrowUpRight } from 'lucide-react';
import {
  CERTIFICATIONS,
  CORE_STACK,
  LANGUAGES_SPOKEN,
  PROFILE,
  TIMELINE_ITEMS,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function AboutExperience() {
  const { t, pick } = useLanguage();

  return (
    <div className="panel-enter mx-auto w-full max-w-[1140px] px-4 pt-16 pb-16 sm:px-7 lg:px-10 lg:pt-8">
      <header className="mb-6 pr-0 lg:pr-32">
        <h1 className="m-0 text-[clamp(2rem,3.6vw,2.65rem)] font-light tracking-[-0.028em] text-white">
          {t.about.heading}
        </h1>
        <p className="mt-1.5 text-[14px] text-white/75">{t.about.intro}</p>
      </header>

      {/* Top Split: Portrait + Editorial Bio */}
      <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="double-bezel lg:col-span-4">
          <div className="double-bezel-inner aspect-[4/5] w-full overflow-hidden">
            <img
              src={PROFILE.portrait}
              alt={t.about.portraitAlt}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-[22px] p-6 sm:p-8 lg:col-span-8">
          <div>
            <span className="font-mono-tabular inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/8 px-3 py-1 text-[10.5px] uppercase tracking-[0.09em] text-[#f5c38b]">
              {pick(PROFILE.location)}
            </span>
            <h2 className="mt-4 mb-4 text-[clamp(1.35rem,2.4vw,1.95rem)] font-light leading-[1.35] tracking-[-0.02em] text-white">
              {t.about.editorialBio}
            </h2>
          </div>

          <div className="mt-6 border-t border-white/12 pt-5">
            <div className="font-mono-tabular mb-2 text-[10.5px] uppercase tracking-[0.1em] text-white/58">
              {t.about.practiceTitle}
            </div>
            <p className="m-0 text-[14px] leading-[1.6] text-white/82">
              {t.about.agencyNote}
            </p>
            <a
              href={PROFILE.links.agency}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 py-2 pr-2 pl-4 text-[13px] font-medium text-white transition-colors hover:bg-white/16"
            >
              <span>{t.about.agencyLinkLabel}</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/14 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Experience & Education Timeline */}
      <section className="glass-panel mb-5 rounded-[20px] p-5 sm:p-7">
        <h2 className="m-0 mb-4 text-[17px] font-semibold tracking-[-0.015em] text-white">
          {t.about.experienceTitle}
        </h2>
        <div className="flex flex-col">
          {TIMELINE_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className={`grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4 ${
                idx < TIMELINE_ITEMS.length - 1 ? 'border-b border-white/10' : ''
              }`}
            >
              <div className="font-mono-tabular text-[12px] text-[#f5c38b] sm:col-span-3">
                {pick(item.period)}
              </div>
              <div className="sm:col-span-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[15px] font-semibold text-white">
                    {pick(item.role)}
                  </span>
                  <span className="text-white/45">·</span>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[14px] font-medium text-[#8ec8ff] hover:text-white"
                    >
                      {item.organization}
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                    </a>
                  ) : (
                    <span className="text-[14px] text-white/82">
                      {item.organization}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 mb-0 text-[13.5px] leading-[1.6] text-white/76">
                  {pick(item.summary)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom 3-Column Glass Cards: Certs / Languages / Tools */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="glass-panel rounded-[18px] p-5">
          <h3 className="m-0 mb-3 text-[15px] font-semibold text-white">
            {t.about.certsTitle}
          </h3>
          <div className="flex flex-col gap-2.5">
            {CERTIFICATIONS.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5"
              >
                <div className="text-[13px] font-medium text-white">
                  {pick(c.title)}
                </div>
                <div className="font-mono-tabular mt-0.5 text-[10.5px] text-white/58">
                  {c.issuer} · {pick(c.date)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[18px] p-5">
          <h3 className="m-0 mb-3 text-[15px] font-semibold text-white">
            {t.about.langsTitle}
          </h3>
          <div className="flex flex-col gap-2.5">
            {LANGUAGES_SPOKEN.map((lang) => (
              <div
                key={lang.name.en}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3.5 py-2.5"
              >
                <span className="text-[13.5px] font-medium text-white">
                  {pick(lang.name)}
                </span>
                <span className="font-mono-tabular text-[11px] text-[#bfe0ff]">
                  {pick(lang.level)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[18px] p-5">
          <h3 className="m-0 mb-3 text-[15px] font-semibold text-white">
            {t.about.toolsTitle}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {CORE_STACK.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-[12px] text-white/90"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
