import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { CORE_STACK, PROFILE, SOFTWARE_PROJECTS } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function FolderProjects() {
  const { t, pick } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <section
      id="code"
      className="w-full scroll-mt-20 border-t border-[var(--rule)] px-5 py-[89px] sm:px-8 lg:py-[144px]"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Stacked header + single external link */}
        <div className="mb-[55px] flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="m-0 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.036em] text-[var(--text)]">
              {t.code.heading}
            </h2>
            <p className="mt-[13px] mb-0 max-w-[54ch] text-[15.5px] leading-[1.6] text-[var(--text-2)]">
              {t.code.intro}
            </p>
          </div>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--rule-strong)] px-4 py-2 text-[13px] font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>{t.code.githubLink}</span>
            <ArrowUpRight size={15} weight="light" />
          </a>
        </div>

        {/* Distinct Layout Family: Full-width Golden Ratio Architectural Ledger (no repetitive cards) */}
        <div className="border-t border-[var(--rule)]">
          {SOFTWARE_PROJECTS.map((proj, idx) => (
            <motion.a
              key={proj.id}
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="golden-split group block border-b border-[var(--rule)] py-[34px] transition-colors duration-200 hover:bg-[var(--bg-hover)] sm:px-4"
            >
              <div className="flex flex-col justify-between gap-3">
                <div>
                  <h3 className="m-0 text-[21px] font-medium tracking-[-0.025em] text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                    {proj.name}
                  </h3>
                  <p className="m-0 mt-1 text-[13.5px] text-[var(--text-2)]">
                    {pick(proj.tagline)}
                  </p>
                </div>

                <div className="font-mono-tabular text-[11.5px] text-[var(--text-3)]">
                  {proj.stack.join(' / ')}
                </div>
              </div>

              <div className="flex items-start justify-between gap-6">
                <p className="m-0 max-w-[56ch] text-[14.5px] leading-[1.65] text-[var(--text-2)]">
                  {pick(proj.description)}
                </p>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--rule)] text-[var(--text-2)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                  <ArrowUpRight size={17} weight="light" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Clean Stack Index */}
        <div className="mt-[55px] flex flex-wrap items-center gap-x-6 gap-y-2.5">
          <span className="font-mono-tabular text-[11.5px] uppercase tracking-[0.12em] text-[var(--text-3)]">
            {t.code.stackTitle}
          </span>
          {CORE_STACK.map((tool) => (
            <span
              key={tool}
              className="text-[13.5px] font-medium text-[var(--text-2)]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
