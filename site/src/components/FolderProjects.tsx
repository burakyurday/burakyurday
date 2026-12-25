import { ArrowUpRight, Code2 } from 'lucide-react';
import { CORE_STACK, PROFILE, SOFTWARE_PROJECTS } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function FolderProjects() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="code"
      className="relative w-full border-t border-[var(--rule)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="m-0 text-[clamp(2rem,4vw,3.1rem)] font-medium tracking-[-0.032em] text-[var(--text)]">
              {t.code.heading}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.65] text-[var(--text-2)]">
              {t.code.intro}
            </p>
          </div>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium text-[var(--text)] transition-colors hover:border-[var(--cobalt)]"
          >
            <span>{t.code.githubLink}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
          </a>
        </div>

        {/* Translucent 3D Glass Folder Grid (Mobile Blue Folders homage) */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SOFTWARE_PROJECTS.map((proj, idx) => (
            <a
              key={proj.id}
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block pt-3"
            >
              {/* Peeking sheet inside the folder */}
              <div
                aria-hidden="true"
                className="folder-peek absolute top-0 right-5 left-5 h-10 rounded-t-xl border border-[var(--rule-strong)] bg-gradient-to-r from-[#2f7bff]/35 via-[#68b5ff]/25 to-[#f5c38b]/25 backdrop-blur-xs"
              />

              {/* Front Glass Folder Body */}
              <div className="glass-folder relative flex min-h-[228px] flex-col justify-between p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="font-mono-tabular inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.09em] text-[var(--text-3)]">
                      <Code2 className="h-3.5 w-3.5 text-[var(--cobalt)]" strokeWidth={1.7} />
                      0{idx + 1} · {pick(proj.status)}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-3)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)]"
                      strokeWidth={1.7}
                    />
                  </div>

                  <h3 className="m-0 text-[20px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {proj.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[var(--cobalt)]">
                    {pick(proj.tagline)}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-[var(--text-2)]">
                    {pick(proj.description)}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tabular rounded-full border border-[var(--rule)] bg-[var(--text)]/[0.04] px-2.5 py-0.5 text-[10.5px] text-[var(--text-2)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono-tabular text-[11px] font-medium text-[var(--text)] opacity-80 group-hover:opacity-100">
                    {t.code.folderHint} →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Core Stack Minimal Strip */}
        <div className="mt-16 flex flex-wrap items-center gap-2 border-t border-[var(--rule)] pt-8">
          <span className="font-mono-tabular mr-3 text-[11px] uppercase tracking-[0.12em] text-[var(--text-3)]">
            {t.code.stackTitle}
          </span>
          {CORE_STACK.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-[var(--rule)] bg-[var(--surface)] px-3.5 py-1 text-[12px] font-medium text-[var(--text-2)]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
