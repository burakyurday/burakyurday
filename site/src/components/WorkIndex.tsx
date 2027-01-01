import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import {
  DESIGN_WORKS,
  type DesignCategory,
  type DesignWork,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export interface WorkIndexProps {
  onOpenWork: (work: DesignWork, scope: DesignWork[]) => void;
}

// Golden Ratio editorial rhythm across 12-col desktop grid (approx 1.618:1 alternating pairs)
function getEditorialSpan(index: number, total: number): string {
  if (total === 1) return 'md:col-span-12';
  const pattern = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-8',
    'md:col-span-4',
    'md:col-span-6',
    'md:col-span-6',
  ];
  return pattern[index % pattern.length];
}

function getEditorialAspect(index: number): string {
  const pattern = [
    'aspect-[16/10]',
    'aspect-[4/3]',
    'aspect-[4/3]',
    'aspect-[16/10]',
    'aspect-[16/9]',
    'aspect-[4/3]',
    'aspect-[16/10]',
    'aspect-[16/10]',
  ];
  return pattern[index % pattern.length];
}

export function WorkIndex({ onOpenWork }: WorkIndexProps) {
  const { t, pick } = useLanguage();
  const reduce = useReducedMotion();
  const [category, setCategory] = useState<DesignCategory>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');

  const categories: Array<{ id: DesignCategory; label: string }> = [
    { id: 'all', label: t.work.filters.all },
    { id: 'brand', label: t.work.filters.brand },
    { id: 'editorial', label: t.work.filters.editorial },
    { id: 'packaging', label: t.work.filters.packaging },
  ];

  const filtered = useMemo(
    () =>
      category === 'all'
        ? DESIGN_WORKS
        : DESIGN_WORKS.filter((item) => item.category === category),
    [category],
  );

  return (
    <section
      id="work"
      className="w-full scroll-mt-20 border-t border-[var(--rule)] px-5 py-[89px] sm:px-8 lg:py-[144px]"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Stacked editorial header + filter controls */}
        <div className="mb-[55px]">
          <h2 className="m-0 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.036em] text-[var(--text)]">
            {t.work.heading}
          </h2>
          <p className="mt-[13px] mb-0 max-w-[54ch] text-[15.5px] leading-[1.6] text-[var(--text-2)]">
            {t.work.intro}
          </p>

          <div className="mt-[34px] flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-[21px]">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border border-[var(--rule)] bg-transparent text-[var(--text-2)] hover:border-[var(--rule-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex rounded-full border border-[var(--rule)] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--text)] text-[var(--bg)]'
                    : 'text-[var(--text-2)] hover:text-[var(--text)]'
                }`}
              >
                {t.work.viewGrid}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[var(--text)] text-[var(--bg)]'
                    : 'text-[var(--text-2)] hover:text-[var(--text)]'
                }`}
              >
                {t.work.viewIndex}
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 gap-x-[34px] gap-y-[55px] md:grid-cols-12">
            {filtered.map((work, idx) => (
              <motion.article
                key={work.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 2) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`col-span-1 ${getEditorialSpan(idx, filtered.length)}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenWork(work, filtered)}
                  className="group block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
                >
                  <div
                    className={`overflow-hidden rounded-[var(--radius-card)] bg-[var(--bg-elev)] ${getEditorialAspect(idx)}`}
                  >
                    <img
                      src={work.image}
                      alt={pick(work.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-[13px] flex items-baseline justify-between gap-4">
                    <h3 className="m-0 text-[16.5px] font-medium tracking-[-0.018em] text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                      {pick(work.title)}
                    </h3>
                    <span className="font-mono-tabular shrink-0 text-[12px] text-[var(--text-3)]">
                      {work.year}
                    </span>
                  </div>
                  <p className="m-0 mt-1 text-[13px] text-[var(--text-2)]">
                    {pick(work.categoryLabel)}
                  </p>
                </button>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="border-t border-[var(--rule)]">
            {filtered.map((work) => (
              <button
                key={work.id}
                type="button"
                onClick={() => onOpenWork(work, filtered)}
                className="group flex w-full cursor-pointer items-center gap-5 border-b border-[var(--rule)] py-[21px] text-left transition-colors duration-200 hover:bg-[var(--bg-hover)] sm:px-3"
              >
                <img
                  src={work.image}
                  alt=""
                  loading="lazy"
                  className="h-12 w-16 shrink-0 rounded-[8px] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[16px] font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {pick(work.title)}
                  </div>
                  <div className="mt-0.5 text-[13px] text-[var(--text-2)]">
                    {pick(work.categoryLabel)}
                  </div>
                </div>
                <span className="font-mono-tabular hidden text-[12.5px] text-[var(--text-3)] sm:inline">
                  {work.year}
                </span>
                <ArrowUpRight
                  size={18}
                  weight="light"
                  className="shrink-0 text-[var(--text-3)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)]"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
