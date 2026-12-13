import { ArrowUpRight, MousePointer2, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/Primitives';

export function HairlineStage() {
  const { locale, t } = useLanguage();

  const layersMeta =
    locale === 'tr'
      ? '01 Baskı · 02 Arayüz · 03 Kod'
      : '01 Plate · 02 Interface · 03 Code';

  return (
    <section
      aria-label={t.hairline.title}
      className="bg-[var(--color-paper)] pb-20 pt-2 text-[var(--color-ink)] sm:pb-24 sm:pt-4 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[var(--radius-panel)] border border-[var(--color-paper-border)] bg-[var(--color-paper-card)]">
          {/* Editorial Stage Header */}
          <div className="flex flex-col gap-5 border-b border-[var(--color-paper-border)] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-ink)]">
                  03.B /
                </span>
                <span className="font-mono-tabular text-xs text-[var(--color-ink-muted)]">
                  {t.hairline.eyebrow}
                </span>
              </div>

              <h3 className="mt-2.5 font-display not-italic text-[clamp(1.25rem,2.2vw,1.625rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)] [overflow-wrap:anywhere]">
                {t.hairline.title}
              </h3>

              <p className="mt-2.5 text-sm leading-[1.6] text-[var(--color-ink-secondary)] sm:text-[15px]">
                {t.hairline.description}
              </p>
            </div>

            <div className="shrink-0 self-start lg:self-end">
              <Button
                variant="secondary"
                size="sm"
                href="/hairline/hairline-studio-layers.html?play=1"
                target="_blank"
              >
                <Play
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{t.hairline.playTour}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>

          {/* Interactive Isometric Hairline Canvas Embed */}
          <div className="w-full bg-[var(--color-paper-card)]">
            <iframe
              src="/hairline/hairline-studio-layers.html?theme=light"
              title={t.hairline.iframeTitle}
              loading="lazy"
              className="block h-[530px] w-full border-0 bg-[var(--color-paper-card)] min-[440px]:h-[620px] sm:h-[700px]"
            />
          </div>

          {/* Subtle Interaction Footnote Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-paper-border)] bg-[var(--color-paper)] px-6 py-3.5 sm:px-8">
            <p className="inline-flex items-center gap-2 text-xs text-[var(--color-ink-secondary)]">
              <MousePointer2
                className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-ink)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{t.hairline.hint}</span>
            </p>
            <span className="font-mono-tabular text-[11px] text-[var(--color-ink-muted)]">
              {layersMeta}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
