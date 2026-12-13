import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DESIGN_WORKS,
  PROFILE,
  type DesignCategory,
  type DesignWork,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { Badge, Button, SectionHeading } from './ui/Primitives';
import { ProjectModal } from './ProjectModal';

const CATEGORY_ORDER: DesignCategory[] = [
  'all',
  'brand',
  'editorial',
  'packaging',
];

function getGridSpanClass(
  category: DesignCategory,
  index: number,
  total: number,
): string {
  if (total === 1) {
    return 'md:col-span-8';
  }
  if (total === 2) {
    return 'md:col-span-6';
  }
  if (category === 'editorial' && total === 5) {
    if (index === 0) return 'md:col-span-7';
    if (index === 1) return 'md:col-span-5';
    return 'md:col-span-4';
  }
  // Balanced 8-item editorial interlock (2 + 2 + 2 + 2 = 4 complete rows)
  const pattern = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-6',
    'md:col-span-6',
    'md:col-span-5',
    'md:col-span-7',
  ];
  return pattern[index % pattern.length];
}

function getAspectClass(spanClass: string): string {
  if (spanClass === 'md:col-span-7' || spanClass === 'md:col-span-8') {
    return 'aspect-[4/3] md:aspect-[16/10]';
  }
  return 'aspect-[4/3]';
}

export function DesignGallery() {
  const { t, pick } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<DesignCategory>('all');
  const [selectedWork, setSelectedWork] = useState<DesignWork | null>(null);

  const counts = useMemo<Record<DesignCategory, number>>(() => {
    const next: Record<DesignCategory, number> = {
      all: DESIGN_WORKS.length,
      brand: 0,
      editorial: 0,
      packaging: 0,
    };
    for (const work of DESIGN_WORKS) {
      next[work.category] += 1;
    }
    return next;
  }, []);

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'all') {
      return DESIGN_WORKS;
    }
    return DESIGN_WORKS.filter((work) => work.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="design"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index={t.design.index}
          eyebrow={t.design.eyebrow}
          title={t.design.title}
          subtitle={t.design.subtitle}
          surface="paper"
          action={
            <Button
              href={PROFILE.links.behance}
              target="_blank"
              variant="secondary"
              size="sm"
            >
              <span>{t.design.viewProfile}</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Button>
          }
        />

        {/* Category Filter Tabs (non-scroll-jumping buttons) */}
        <div
          role="tablist"
          aria-label={t.design.eyebrow}
          className="mt-8 flex flex-wrap items-center gap-2 sm:mt-10"
        >
          {CATEGORY_ORDER.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="design-works-grid"
                onClick={() => setActiveCategory(category)}
                className={[
                  'inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] border px-3.5 text-[13px] font-medium',
                  'transition-[background-color,border-color,color] duration-[var(--dur-fast)] ease-[var(--ease-out)]',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
                  isActive
                    ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                    : 'border-[var(--color-paper-border)] bg-[var(--color-paper-card)] text-[var(--color-ink-secondary)] hover:border-[var(--color-paper-border-strong)] hover:text-[var(--color-ink)]',
                ].join(' ')}
              >
                <span>{t.design.filters[category]}</span>
                <span
                  className={[
                    'font-mono-tabular text-[11px]',
                    isActive
                      ? 'text-[var(--color-obsidian-secondary)]'
                      : 'text-[var(--color-ink-muted)]',
                  ].join(' ')}
                >
                  {counts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div
          id="design-works-grid"
          role="tabpanel"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12"
        >
          {filteredWorks.map((work, idx) => {
            const spanClass = getGridSpanClass(
              activeCategory,
              idx,
              filteredWorks.length,
            );
            const aspectClass = getAspectClass(spanClass);
            const titleText = pick(work.title);
            const summaryText = pick(work.summary);
            const categoryText = pick(work.categoryLabel);

            return (
              <article
                key={work.id}
                className={['min-w-0', spanClass].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => setSelectedWork(work)}
                  aria-label={`${titleText} — ${t.design.openWork}`}
                  className="group flex h-full w-full cursor-pointer flex-col overflow-clip rounded-[var(--radius-card)] border border-[var(--color-paper-border)] bg-[var(--color-paper-card)] text-left transition-[border-color,background-color] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:border-[var(--color-paper-border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                >
                  {/* Artwork Preview */}
                  <div
                    className={[
                      'relative w-full overflow-clip border-b border-[var(--color-paper-border)] bg-[var(--color-paper-2)]',
                      aspectClass,
                    ].join(' ')}
                  >
                    <img
                      src={work.image}
                      alt={titleText}
                      width={808}
                      height={632}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Editorial Card Metadata */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-ink)]">
                            {work.index}
                          </span>
                          <span
                            className="text-xs text-[var(--color-paper-border-strong)]"
                            aria-hidden="true"
                          >
                            /
                          </span>
                          <span className="font-mono-tabular text-xs text-[var(--color-ink-muted)]">
                            {work.year}
                          </span>
                        </div>

                        <Badge tone="paper">{categoryText}</Badge>
                      </div>

                      <h3 className="font-display not-italic mt-3.5 min-w-0 text-lg font-semibold leading-[1.22] tracking-[-0.02em] text-[var(--color-ink)] [overflow-wrap:anywhere] sm:text-[21px]">
                        {titleText}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-[1.58] text-[var(--color-ink-secondary)]">
                        {summaryText}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[var(--color-paper-border)] pt-3.5">
                      <span className="font-mono-tabular min-w-0 truncate text-xs text-[var(--color-ink-muted)]">
                        {work.tools.slice(0, 2).join(' · ')}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-[var(--color-ink)]">
                        <span>{t.design.openWork}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal work={selectedWork} onClose={() => setSelectedWork(null)} />
    </section>
  );
}
