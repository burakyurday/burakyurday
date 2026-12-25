import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DESIGN_WORKS,
  type DesignCategory,
  type DesignWork,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export interface DesignGalleryProps {
  onOpenWork: (work: DesignWork, scope: DesignWork[]) => void;
}

export function DesignGallery({ onOpenWork }: DesignGalleryProps) {
  const { t, pick } = useLanguage();
  const [category, setCategory] = useState<DesignCategory>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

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
    <div className="panel-enter mx-auto w-full max-w-[1140px] px-4 pt-16 pb-16 sm:px-7 lg:px-10 lg:pt-8">
      <header className="mb-5 pr-0 lg:pr-32">
        <h1 className="m-0 text-[clamp(2rem,3.6vw,2.65rem)] font-light tracking-[-0.028em] text-white">
          {t.work.heading}
        </h1>
        <p className="mt-1.5 text-[14px] text-white/75">{t.work.intro}</p>
      </header>

      {/* Glass Filter Toolbar */}
      <div className="glass-panel mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[16px] p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((item) => {
            const active = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${
                  active
                    ? 'border-white/38 bg-[#448aff]/36 text-white'
                    : 'border-white/14 bg-white/[0.05] text-white/78 hover:bg-white/12 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded-[11px] border border-white/14 bg-white/[0.05] p-0.5">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`cursor-pointer rounded-[9px] px-3 py-1 text-[12px] font-medium transition-colors ${
              viewMode === 'grid'
                ? 'bg-[#448aff]/36 text-white'
                : 'text-white/68 hover:text-white'
            }`}
          >
            {t.work.viewGrid}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`cursor-pointer rounded-[9px] px-3 py-1 text-[12px] font-medium transition-colors ${
              viewMode === 'list'
                ? 'bg-[#448aff]/36 text-white'
                : 'text-white/68 hover:text-white'
            }`}
          >
            {t.work.viewIndex}
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((work) => (
            <button
              key={work.id}
              type="button"
              onClick={() => onOpenWork(work, filtered)}
              className="double-bezel group flex cursor-pointer flex-col text-left transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1"
            >
              <div className="double-bezel-inner flex h-full w-full flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a1c48]">
                  <img
                    src={work.image}
                    alt={pick(work.title)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#08163a]/62 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="font-mono-tabular mb-1.5 flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.08em] text-white/62">
                      <span>{pick(work.categoryLabel)}</span>
                      <span>{work.year}</span>
                    </div>
                    <h2 className="m-0 text-[15.5px] font-semibold leading-[1.3] text-white">
                      {pick(work.title)}
                    </h2>
                  </div>
                  <div className="font-mono-tabular mt-3 text-[11px] text-white/55">
                    {work.tools.slice(0, 2).join(' · ')}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="glass-panel overflow-hidden rounded-[18px]">
          {filtered.map((work, idx) => (
            <button
              key={work.id}
              type="button"
              onClick={() => onOpenWork(work, filtered)}
              className={`group flex w-full cursor-pointer items-center gap-4 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.08] ${
                idx < filtered.length - 1 ? 'border-b border-white/10' : ''
              }`}
            >
              <img
                src={work.image}
                alt=""
                className="h-11 w-14 shrink-0 rounded-lg border border-white/15 object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[14.5px] font-semibold text-white">
                  {pick(work.title)}
                </div>
                <div className="font-mono-tabular mt-0.5 text-[11px] text-white/62">
                  {pick(work.categoryLabel)} · {work.tools.join(' · ')}
                </div>
              </div>
              <span className="font-mono-tabular hidden shrink-0 text-[12px] text-white/68 sm:inline">
                {work.year}
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-white/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                strokeWidth={1.7}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
