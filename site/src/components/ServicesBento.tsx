import {
  ArrowUpRight,
  Compass,
  Cpu,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CAPABILITIES, CORE_STACK } from '../data/portfolio';
import { Badge, Button, SectionHeading } from './ui/Primitives';

export function ServicesBento() {
  const { t, pick } = useLanguage();

  const wideCard =
    CAPABILITIES.find((item) => item.variant === 'wide') ?? CAPABILITIES[0];
  const mediumCards = CAPABILITIES.filter((item) => item.variant === 'medium');
  const tallCard =
    CAPABILITIES.find((item) => item.variant === 'tall') ?? CAPABILITIES[3];

  const mediumIcons = [LayoutGrid, Cpu] as const;

  return (
    <section
      id="craft"
      aria-label={t.craft.title}
      className="scroll-mt-24 bg-[var(--color-paper)] pb-8 pt-20 text-[var(--color-ink)] sm:pb-10 sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={t.craft.index}
          eyebrow={t.craft.eyebrow}
          title={t.craft.title}
          subtitle={t.craft.subtitle}
          surface="paper"
        />

        {/* 21st.dev Bento4 Asymmetric Geometry: Left (Wide + 2 Medium) | Right (348px Tall Anchor) */}
        <div className="mt-12 grid w-full grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_348px]">
          <div className="grid min-w-0 grid-cols-1 gap-6">
            {/* Card 01 — Wide: Brand Identity & Pre-Press */}
            <article className="group min-w-0 rounded-[var(--radius-panel)] border border-[var(--color-paper-border)] bg-[var(--color-paper-card)] p-6 transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:border-[var(--color-paper-border-strong)] sm:p-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-center">
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-ink)]">
                      {wideCard.index} /
                    </span>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-paper-border)] bg-[var(--color-paper)] text-[var(--color-ink-secondary)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:border-[var(--color-paper-border-strong)] group-hover:bg-[var(--color-accent-soft)] group-hover:text-[var(--color-accent-ink)]">
                      <Layers
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display not-italic text-[clamp(1.375rem,2.2vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)] [overflow-wrap:anywhere]">
                    {pick(wideCard.title)}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-[var(--color-ink-secondary)]">
                    {pick(wideCard.subtitle)}
                  </p>

                  <p className="mt-3 max-w-[52ch] text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                    {pick(wideCard.description)}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {wideCard.tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono-tabular rounded-[8px] border border-[var(--color-paper-border)] bg-[var(--color-paper)] px-2.5 py-1 text-[11px] text-[var(--color-ink-secondary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Subtle Dashed Blueprint Registration SVG Frame */}
                <div className="blueprint-frame flex min-w-0 flex-col justify-between bg-[var(--color-paper)] p-4 sm:p-5">
                  <svg
                    viewBox="0 0 240 156"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-auto w-full text-[var(--color-paper-border-strong)]"
                    aria-hidden="true"
                  >
                    {/* Crop & trim corner ticks */}
                    <path
                      d="M16 26H6M26 16V6M224 26H234M214 16V6M16 130H6M26 140V150M224 130H234M214 140V150"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    {/* Live area frame */}
                    <rect
                      x="26"
                      y="26"
                      width="188"
                      height="104"
                      rx="4"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    {/* Column guide lines */}
                    <line
                      x1="88"
                      y1="26"
                      x2="88"
                      y2="130"
                      stroke="currentColor"
                      strokeWidth="0.75"
                      strokeDasharray="2 3"
                    />
                    <line
                      x1="152"
                      y1="26"
                      x2="152"
                      y2="130"
                      stroke="currentColor"
                      strokeWidth="0.75"
                      strokeDasharray="2 3"
                    />
                    {/* Optical registration mark */}
                    <circle
                      cx="120"
                      cy="78"
                      r="18"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <circle
                      cx="120"
                      cy="78"
                      r="5"
                      className="text-[var(--color-ink-muted)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:text-[var(--color-accent)]"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                    <path
                      d="M120 52V104M94 78H146"
                      stroke="currentColor"
                      strokeWidth="0.9"
                    />
                    {/* Color bar registration squares */}
                    <rect
                      x="38"
                      y="112"
                      width="8"
                      height="8"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <rect
                      x="50"
                      y="112"
                      width="8"
                      height="8"
                      rx="1.5"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <rect
                      x="62"
                      y="112"
                      width="8"
                      height="8"
                      rx="1.5"
                      className="text-[var(--color-ink-muted)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:text-[var(--color-accent)]"
                      fill="currentColor"
                    />
                  </svg>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--color-paper-border)] pt-2.5 font-mono-tabular text-[11px] text-[var(--color-ink-muted)]">
                    <span className="truncate">{t.craft.blueprintLabel}</span>
                    <span className="shrink-0">0.0mm</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Bottom 2-Column Pair: Card 02 & Card 03 */}
            <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              {mediumCards.map((card, idx) => {
                const Icon = mediumIcons[idx] ?? LayoutGrid;
                return (
                  <article
                    key={card.id}
                    className="group flex min-w-0 flex-col justify-between rounded-[var(--radius-panel)] border border-[var(--color-paper-border)] bg-[var(--color-paper-card)] p-6 transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:border-[var(--color-paper-border-strong)] sm:p-7"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-ink)]">
                          {card.index} /
                        </span>
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-paper-border)] bg-[var(--color-paper)] text-[var(--color-ink-secondary)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:border-[var(--color-paper-border-strong)] group-hover:bg-[var(--color-accent-soft)] group-hover:text-[var(--color-accent-ink)]">
                          <Icon
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                      </div>

                      <h3 className="mt-5 font-display not-italic text-xl font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--color-ink)] [overflow-wrap:anywhere]">
                        {pick(card.title)}
                      </h3>

                      <p className="mt-1.5 text-sm font-medium text-[var(--color-ink-secondary)]">
                        {pick(card.subtitle)}
                      </p>

                      <p className="mt-3 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                        {pick(card.description)}
                      </p>
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--color-paper-border)] pt-4">
                      {card.tags.map((tag) => (
                        <li
                          key={tag}
                          className="font-mono-tabular rounded-[8px] border border-[var(--color-paper-border)] bg-[var(--color-paper)] px-2.5 py-1 text-[11px] text-[var(--color-ink-secondary)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Card 04 — Tall Right Anchor: Mutfak Ajans Founder Studio (Obsidian Surface) */}
          <article className="relative flex min-w-0 flex-col justify-between rounded-[var(--radius-panel)] border border-[var(--color-obsidian-border)] bg-[var(--color-obsidian)] p-6 text-[var(--color-obsidian-text)] sm:p-8">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-on-dark)]">
                  {tallCard.index} /
                </span>
                <Badge tone="obsidian">{t.craft.studioBadge}</Badge>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-obsidian-border-strong)] bg-[var(--color-obsidian-2)] text-[var(--color-accent-on-dark)]">
                  <Compass
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display not-italic text-2xl font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--color-obsidian-text)] [overflow-wrap:anywhere]">
                    {pick(tallCard.title)}
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-sm font-medium leading-snug text-[var(--color-obsidian-secondary)]">
                {pick(tallCard.subtitle)}
              </p>

              <p className="mt-3 text-sm leading-[1.65] text-[var(--color-obsidian-secondary)]">
                {pick(tallCard.description)}
              </p>

              <ul className="mt-7 divide-y divide-[var(--color-obsidian-border)] border-y border-[var(--color-obsidian-border)]">
                {tallCard.tags.map((discipline, idx) => (
                  <li
                    key={discipline}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <span className="text-[var(--color-obsidian-text)]">
                      {discipline}
                    </span>
                    <span className="font-mono-tabular text-xs text-[var(--color-obsidian-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {tallCard.ctaUrl && tallCard.ctaLabel ? (
              <div className="mt-8">
                <Button
                  variant="primary"
                  size="md"
                  href={tallCard.ctaUrl}
                  target="_blank"
                  className="w-full justify-between"
                >
                  <span>{pick(tallCard.ctaLabel)}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Button>
              </div>
            ) : null}
          </article>
        </div>

        {/* Quiet Compact Core Stack Mono Strip */}
        <div className="mt-6 rounded-[var(--radius-card)] border border-[var(--color-paper-border)] bg-[var(--color-paper-card)] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <span className="font-mono-tabular shrink-0 text-xs font-medium text-[var(--color-ink-muted)]">
              {t.craft.stackLabel}
            </span>
            <ul className="flex flex-wrap gap-1.5 md:justify-end">
              {CORE_STACK.map((tool) => (
                <li
                  key={tool}
                  className="font-mono-tabular rounded-[8px] border border-[var(--color-paper-border)] bg-[var(--color-paper)] px-2.5 py-1 text-xs text-[var(--color-ink-secondary)]"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
