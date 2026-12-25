import { ArrowUpRight, Code2 } from 'lucide-react';
import {
  CORE_STACK,
  PROFILE,
  SOFTWARE_PROJECTS,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function EngineeringShowcase() {
  const { t, pick } = useLanguage();
  const featured = SOFTWARE_PROJECTS.find((p) => p.featured) ?? SOFTWARE_PROJECTS[0];
  const others = SOFTWARE_PROJECTS.filter((p) => p.id !== featured.id);

  return (
    <div className="panel-enter mx-auto w-full max-w-[1140px] px-4 pt-16 pb-16 sm:px-7 lg:px-10 lg:pt-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4 pr-0 lg:pr-32">
        <div>
          <h1 className="m-0 text-[clamp(2rem,3.6vw,2.65rem)] font-light tracking-[-0.028em] text-white">
            {t.code.heading}
          </h1>
          <p className="mt-1.5 max-w-[640px] text-[14px] leading-[1.6] text-white/76">
            {t.code.intro}
          </p>
        </div>

        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-[12.5px] font-medium text-white/92 transition-colors hover:border-white/35 hover:bg-white/14"
        >
          <span>{t.code.githubLink}</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
        </a>
      </header>

      {/* Featured Build — Double-Bezel Hero Card */}
      <div className="double-bezel mb-5">
        <div className="double-bezel-inner relative grid grid-cols-1 gap-6 overflow-hidden p-6 sm:p-8 lg:grid-cols-12">
          <img
            src="/assets/cover-ai.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06153c]/95 via-[#09205a]/85 to-[#06153c]/58"
          />

          <div className="relative z-10 flex flex-col justify-between lg:col-span-8">
            <div>
              <span className="font-mono-tabular inline-flex items-center gap-2 rounded-full border border-[#f5c38b]/40 bg-[#f5c38b]/14 px-3 py-1 text-[10.5px] uppercase tracking-[0.09em] text-[#ffe0b5]">
                <Code2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                {t.code.featuredBadge} · {pick(featured.status)}
              </span>
              <h2 className="mt-4 mb-1.5 text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold tracking-[-0.028em] text-white">
                {featured.name}
              </h2>
              <p className="m-0 text-[15px] font-medium text-[#a8d2ff]">
                {pick(featured.tagline)}
              </p>
              <p className="mt-3 max-w-[60ch] text-[14px] leading-[1.65] text-white/82">
                {pick(featured.description)}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {featured.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tabular rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[11px] text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-end lg:col-span-4 lg:justify-end">
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-white/30 bg-gradient-to-br from-[#428eff]/92 to-[#185ad6]/95 py-2.5 pr-2.5 pl-5 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(4,20,76,0.4)] transition-transform duration-200 active:scale-[0.98]"
            >
              <span>{pick(featured.urlLabel)}</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/18 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Other Projects Grid */}
      <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {others.map((proj) => (
          <a
            key={proj.id}
            href={proj.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group flex flex-col justify-between rounded-[18px] p-5 sm:p-6"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono-tabular rounded-full border border-[#68b5ff]/35 bg-[#68b5ff]/18 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.07em] text-[#bfe0ff]">
                  {pick(proj.status)}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-white/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  strokeWidth={1.7}
                />
              </div>
              <h3 className="m-0 text-[18px] font-semibold tracking-[-0.015em] text-white">
                {proj.name}
              </h3>
              <p className="mt-1 text-[13px] font-medium text-[#f5c38b]">
                {pick(proj.tagline)}
              </p>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-white/78">
                {pick(proj.description)}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
              <div className="flex flex-wrap gap-1.5">
                {proj.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tabular rounded-md bg-white/[0.08] px-2 py-0.5 text-[10.5px] text-white/84"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="font-mono-tabular text-[11px] text-[#8ec8ff]">
                {pick(proj.urlLabel)}
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Core Stack Strip */}
      <div className="glass-panel rounded-[18px] p-5">
        <div className="font-mono-tabular mb-3 text-[10.5px] uppercase tracking-[0.1em] text-white/58">
          {t.code.stackTitle}
        </div>
        <div className="flex flex-wrap gap-2">
          {CORE_STACK.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-white/16 bg-white/[0.07] px-3.5 py-1.5 text-[12.5px] font-medium text-white/90"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
