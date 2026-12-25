import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DESIGN_WORKS,
  type DesignCategory,
  type DesignWork,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export interface WorkIndexProps {
  onOpenWork: (work: DesignWork, scope: DesignWork[]) => void;
}

export function WorkIndex({ onOpenWork }: WorkIndexProps) {
  const { t, pick } = useLanguage();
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
      className="relative w-full border-t border-[var(--rule)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="m-0 text-[clamp(2rem,4vw,3.1rem)] font-medium tracking-[-0.032em] text-[var(--text)]">
              {t.work.heading}
            </h2>
            <p className="mt-2.5 text-[15px] text-[var(--text-2)]">{t.work.intro}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                      active
                        ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-white'
                        : 'border-[var(--rule-strong)] bg-transparent text-[var(--text-2)] hover:text-[var(--text)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex rounded-full border border-[var(--rule-strong)] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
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
                className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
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
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((work) => (
              <button
                key={work.id}
                type="button"
                onClick={() => onOpenWork(work, filtered)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-[18px] border border-[var(--rule)] bg-[var(--surface)] text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[var(--cobalt)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elev)]">
                  <img
                    src={work.image}
                    alt={pick(work.title)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--cta-bg)] text-[var(--cta-ink)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="font-mono-tabular mb-1.5 flex items-center justify-between text-[10.5px] uppercase tracking-[0.07em] text-[var(--text-3)]">
                      <span>{pick(work.categoryLabel)}</span>
                      <span>{work.year}</span>
                    </div>
                    <h3 className="m-0 text-[14.5px] font-semibold leading-[1.32] text-[var(--text)]">
                      {pick(work.title)}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-[20px] border border-[var(--rule)] bg-[var(--surface)]">
            {filtered.map((work, idx) => (
              <button
                key={work.id}
                type="button"
                onClick={() => onOpenWork(work, filtered)}
                className={`group flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--text)]/[0.05] ${
                  idx < filtered.length - 1 ? 'border-b border-[var(--rule)]' : ''
                }`}
              >
                <span className="font-mono-tabular w-7 shrink-0 text-[12px] text-[var(--text-3)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <img
                  src={work.image}
                  alt=""
                  className="h-11 w-14 shrink-0 rounded-lg border border-[var(--rule)] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15px] font-semibold text-[var(--text)]">
                    {pick(work.title)}
                  </div>
                  <div className="font-mono-tabular mt-0.5 text-[11px] text-[var(--text-3)]">
                    {pick(work.categoryLabel)} · {work.tools.join(' · ')}
                  </div>
                </div>
                <span className="font-mono-tabular hidden text-[12.5px] text-[var(--text-2)] sm:inline">
                  {work.year}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--text-3)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)]"
                  strokeWidth={1.7}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
