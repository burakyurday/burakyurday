import { ArrowUpRight, Award, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CERTIFICATIONS,
  LANGUAGES_SPOKEN,
  PROFILE,
  TIMELINE_ITEMS,
} from '../data/portfolio';
import { Badge, Button, SectionHeading } from './ui/Primitives';

export function ExperienceTimeline() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="experience"
      aria-label={t.experience.title}
      className="scroll-mt-24 border-t border-[var(--color-paper-border)] bg-[var(--color-paper)] py-20 text-[var(--color-ink)] sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={t.experience.index}
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
          surface="paper"
          action={
            <Button
              variant="secondary"
              size="sm"
              href={PROFILE.links.linkedin}
              target="_blank"
            >
              <span>{t.experience.viewLinkedin}</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] lg:items-start">
          {/* Left: Tabular Chronological Timeline */}
          <ol className="min-w-0 divide-y divide-[var(--color-paper-border)] border-y border-[var(--color-paper-border)]">
            {TIMELINE_ITEMS.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-[176px_minmax(0,1fr)] sm:gap-6 sm:py-7"
              >
                <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-start sm:gap-2.5">
                  <span className="font-mono-tabular text-xs font-medium text-[var(--color-ink-secondary)]">
                    {pick(item.period)}
                  </span>
                  <Badge
                    tone={item.type === 'experience' ? 'accent' : 'paper'}
                  >
                    {t.experience.types[item.type]}
                  </Badge>
                </div>

                <div className="min-w-0">
                  <h3 className="font-display not-italic text-lg font-semibold leading-[1.25] tracking-[-0.015em] text-[var(--color-ink)] [overflow-wrap:anywhere] sm:text-[19px]">
                    {pick(item.role)}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--color-accent-ink)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                      >
                        <span>{item.organization}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span className="font-medium text-[var(--color-ink)]">
                        {item.organization}
                      </span>
                    )}
                    <span
                      className="text-[var(--color-ink-muted)]"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span className="text-[var(--color-ink-muted)]">
                      {pick(item.location)}
                    </span>
                  </div>

                  <p className="mt-2.5 max-w-[60ch] text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                    {pick(item.summary)}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Right: Certifications & Languages */}
          <div className="flex min-w-0 flex-col gap-6">
            {/* Verified Certifications */}
            <div className="rounded-[var(--radius-panel)] border border-[var(--color-paper-border)] bg-[var(--color-paper-card)] p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display not-italic text-lg font-semibold leading-snug tracking-[-0.015em] text-[var(--color-ink)] [overflow-wrap:anywhere]">
                    {t.experience.certificationsTitle}
                  </h3>
                  <p className="mt-1 font-mono-tabular text-xs text-[var(--color-ink-muted)]">
                    {t.experience.certificationsSubtitle}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-paper-border)] bg-[var(--color-paper)] text-[var(--color-accent-ink)]">
                  <Award
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </div>

              <ul className="mt-5 divide-y divide-[var(--color-paper-border)] border-t border-[var(--color-paper-border)]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="py-3.5 last:pb-0">
                    <div className="text-sm font-medium leading-snug text-[var(--color-ink)]">
                      {pick(cert.title)}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-[var(--color-ink-secondary)]">
                        {cert.issuer} · {pick(cert.date)}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[var(--color-ink-muted)]">
                        {cert.credentialId}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages Spoken */}
            <div className="rounded-[var(--radius-panel)] border border-[var(--color-paper-border)] bg-[var(--color-paper-card)] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display not-italic text-lg font-semibold leading-snug tracking-[-0.015em] text-[var(--color-ink)] [overflow-wrap:anywhere]">
                  {t.experience.languagesTitle}
                </h3>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-paper-border)] bg-[var(--color-paper)] text-[var(--color-accent-ink)]">
                  <Globe
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </div>

              <ul className="mt-5 divide-y divide-[var(--color-paper-border)] border-t border-[var(--color-paper-border)]">
                {LANGUAGES_SPOKEN.map((language) => (
                  <li
                    key={language.name.en}
                    className="flex items-center justify-between gap-4 py-3.5 last:pb-0"
                  >
                    <span className="text-sm font-medium text-[var(--color-ink)]">
                      {pick(language.name)}
                    </span>
                    <span className="font-mono-tabular text-xs text-[var(--color-ink-secondary)]">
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
