import { useLanguage } from '../context/LanguageContext';
import { PROFILE, SOFTWARE_PROJECTS } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function EngineeringShowcase() {
  const { t, pick } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="code"
      aria-labelledby="code-heading"
      className="scroll-mt-20 mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <div
        ref={ref}
        data-visible={visible}
        className="reveal-block grid grid-cols-1 gap-10 border-t border-[var(--rule)] pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Sticky Left Column: Heading, Intro & GitHub Link */}
        <div className="min-w-0 self-start lg:sticky lg:top-28 lg:col-span-4">
          <h2
            id="code-heading"
            className="text-[clamp(1.75rem,3.6vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.032em] text-[var(--ink)]"
          >
            {t.code.heading}
          </h2>

          <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.6] text-[var(--ink-2)]">
            {t.code.intro}
          </p>

          <div className="mt-6">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-mono-tabular text-[13px] text-[var(--ink)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--accent)]"
            >
              <span>{t.code.githubLink}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Right Column: Hairline-Divided Software Index */}
        <div className="min-w-0 lg:col-span-8">
          <ul className="min-w-0">
            {SOFTWARE_PROJECTS.map((project, idx) => (
              <li key={project.id} className="min-w-0">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={[
                    'group -mx-2 block rounded-[2px] border-b border-[var(--rule)] px-2 transition-colors duration-[var(--dur-fast)] hover:bg-[var(--hover-wash)]',
                    idx === 0 ? 'pb-7 pt-0 sm:pb-9' : 'py-7 sm:py-9',
                  ].join(' ')}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-[20px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--ink)] transition-colors duration-[var(--dur-fast)] group-hover:text-[var(--accent)] sm:text-[26px]">
                        {project.name}
                      </h3>
                      <span className="font-mono-tabular text-[11px] text-[var(--ink-3)]">
                        {pick(project.status)}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="shrink-0 pt-1 text-[16px] leading-none text-[var(--ink-3)] transition-[color,transform] duration-[var(--dur-fast)] ease-[var(--ease-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] sm:text-[18px]"
                    >
                      ↗
                    </span>
                  </div>

                  <p className="mt-2.5 max-w-[58ch] text-[14px] leading-[1.62] text-[var(--ink-2)] sm:text-[15px]">
                    {pick(project.description)}
                  </p>

                  <p className="font-mono-tabular mt-4 text-[12px] text-[var(--ink-3)]">
                    {project.stack.join(' · ')}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
