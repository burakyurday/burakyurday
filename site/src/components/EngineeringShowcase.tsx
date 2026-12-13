import {
  ArrowDown,
  ArrowUpRight,
  Cloud,
  Cpu,
  FolderTree,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, SOFTWARE_PROJECTS } from '../data/portfolio';
import { Badge, Button, SectionHeading } from './ui/Primitives';

const ARCHITECTURE_ICONS = [FolderTree, Cpu, Cloud] as const;

export function EngineeringShowcase() {
  const { t, pick } = useLanguage();

  const featuredProject =
    SOFTWARE_PROJECTS.find((project) => project.featured) ??
    SOFTWARE_PROJECTS[0];
  const secondaryProjects = SOFTWARE_PROJECTS.filter(
    (project) => project.id !== featuredProject.id,
  );

  return (
    <section
      id="engineering"
      aria-label={t.engineering.title}
      className="scroll-mt-24 border-y border-[var(--color-obsidian-border)] bg-[var(--color-obsidian)] py-20 text-[var(--color-obsidian-text)] sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={t.engineering.index}
          eyebrow={t.engineering.eyebrow}
          title={t.engineering.title}
          subtitle={t.engineering.subtitle}
          surface="obsidian"
          action={
            <Button
              variant="obsidian"
              size="sm"
              href={PROFILE.links.github}
              target="_blank"
            >
              <span>{t.engineering.viewGithub}</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
          }
        />

        {/* Featured Spotlight: Mutfak Sync */}
        <article className="mt-12 rounded-[var(--radius-panel)] border border-[var(--color-obsidian-border)] bg-[var(--color-obsidian-2)] p-4 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-stretch lg:gap-10">
            <div className="flex min-w-0 flex-col justify-between gap-7">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-on-dark)]">
                    {featuredProject.index} /
                  </span>
                  <Badge
                    tone="obsidian"
                    className="border-[var(--color-obsidian-border-strong)] text-[var(--color-obsidian-text)]"
                  >
                    {t.engineering.featuredLabel}
                  </Badge>
                  <Badge tone="obsidian">{pick(featuredProject.status)}</Badge>
                </div>

                <h3 className="mt-4 font-display not-italic text-[clamp(1.625rem,2.7vw,2.25rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--color-obsidian-text)] [overflow-wrap:anywhere]">
                  {featuredProject.name}
                </h3>

                <p className="mt-2 text-base font-medium leading-snug text-[var(--color-obsidian-text)]">
                  {pick(featuredProject.tagline)}
                </p>

                <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.65] text-[var(--color-obsidian-secondary)]">
                  {pick(featuredProject.description)}
                </p>

                {featuredProject.metricsNote ? (
                  <p className="mt-4 font-mono-tabular text-xs text-[var(--color-obsidian-muted)]">
                    {pick(featuredProject.metricsNote)}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-5 border-t border-[var(--color-obsidian-border)] pt-6">
                <ul
                  aria-label="Technology stack"
                  className="flex flex-wrap gap-2"
                >
                  {featuredProject.stack.map((item) => (
                    <li
                      key={item}
                      className="font-mono-tabular rounded-[8px] border border-[var(--color-obsidian-border)] bg-[var(--color-obsidian)] px-2.5 py-1 text-xs text-[var(--color-obsidian-secondary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="self-start">
                  <Button
                    variant="primary"
                    size="md"
                    href={featuredProject.url}
                    target="_blank"
                  >
                    <span>{pick(featuredProject.urlLabel)}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              </div>
            </div>

            {/* Clean Architectural Flow Diagram (Hairline Schematic — No Fake OS/Browser Chrome) */}
            <div className="blueprint-frame-dark flex min-w-0 flex-col justify-between bg-[var(--color-obsidian)] p-3.5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-obsidian-border)] pb-3.5 sm:pb-4">
                <span className="font-mono-tabular text-xs font-medium text-[var(--color-obsidian-secondary)]">
                  {t.engineering.architectureTitle}
                </span>
                <span className="font-mono-tabular text-[11px] text-[var(--color-accent-on-dark)]">
                  01 → 02 → 03
                </span>
              </div>

              <ol className="my-4 flex flex-col sm:my-5">
                {t.engineering.architectureSteps.map((step, idx) => {
                  const Icon = ARCHITECTURE_ICONS[idx] ?? Cpu;
                  const isEngine = idx === 1;

                  return (
                    <li key={step.code} className="min-w-0">
                      <div
                        className={[
                          'flex flex-col items-start gap-2 rounded-[var(--radius-control)] border p-3.5 sm:flex-row sm:items-start sm:gap-3.5 sm:p-4',
                          isEngine
                            ? 'border-[var(--color-obsidian-border-strong)] bg-[var(--color-obsidian-3)]'
                            : 'border-[var(--color-obsidian-border)] bg-[var(--color-obsidian-2)]',
                        ].join(' ')}
                      >
                        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:shrink-0 sm:pt-0.5">
                          <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-on-dark)]">
                            {step.code}
                          </span>
                          <Icon
                            className={[
                              'h-4 w-4 shrink-0 sm:hidden',
                              isEngine
                                ? 'text-[var(--color-accent-on-dark)]'
                                : 'text-[var(--color-obsidian-muted)]',
                            ].join(' ')}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </div>
                        <div className="w-full min-w-0 flex-1">
                          <div className="text-sm font-medium leading-snug text-[var(--color-obsidian-text)]">
                            {step.label}
                          </div>
                          <div className="mt-1 font-mono-tabular text-xs leading-relaxed text-[var(--color-obsidian-muted)] sm:mt-0.5">
                            {step.detail}
                          </div>
                        </div>
                        <Icon
                          className={[
                            'mt-0.5 hidden h-4 w-4 shrink-0 sm:block',
                            isEngine
                              ? 'text-[var(--color-accent-on-dark)]'
                              : 'text-[var(--color-obsidian-muted)]',
                          ].join(' ')}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </div>

                      {idx < t.engineering.architectureSteps.length - 1 ? (
                        <div
                          className="flex items-center gap-2.5 py-1.5 pl-5"
                          aria-hidden="true"
                        >
                          <span className="h-4 w-px bg-[var(--color-obsidian-border-strong)]" />
                          <ArrowDown
                            className="h-3.5 w-3.5 text-[var(--color-obsidian-muted)]"
                            strokeWidth={1.75}
                          />
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-obsidian-border)] pt-3.5 font-mono-tabular text-[11px] text-[var(--color-obsidian-muted)]">
                <span>Rust · Tauri · React</span>
                <span>FS → Diff → Drive</span>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Projects 2-Column Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {secondaryProjects.map((project) => (
            <article key={project.id} className="min-w-0">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-w-0 flex-col justify-between rounded-[var(--radius-panel)] border border-[var(--color-obsidian-border)] bg-[var(--color-obsidian-2)] p-6 transition-[border-color,background-color] duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:border-[var(--color-obsidian-border-strong)] hover:bg-[var(--color-obsidian-3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:p-7"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-on-dark)]">
                        {project.index} /
                      </span>
                      <Badge tone="obsidian">{pick(project.status)}</Badge>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[var(--color-obsidian-muted)] transition-[color,transform] duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent-on-dark)]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 font-display not-italic text-xl font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--color-obsidian-text)] [overflow-wrap:anywhere]">
                    {project.name}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium leading-snug text-[var(--color-obsidian-secondary)]">
                    {pick(project.tagline)}
                  </p>

                  <p className="mt-3 text-sm leading-[1.65] text-[var(--color-obsidian-secondary)]">
                    {pick(project.description)}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-obsidian-border)] pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-tabular rounded-[8px] border border-[var(--color-obsidian-border)] bg-[var(--color-obsidian)] px-2 py-1 text-[11px] text-[var(--color-obsidian-muted)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-[var(--color-accent-on-dark)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:text-[var(--color-obsidian-text)]">
                    <span>{pick(project.urlLabel)}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
