import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  DESIGN_WORKS,
  type DesignCategory,
  type DesignWork,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import { ProjectModal } from './ProjectModal';

type ViewMode = 'grid' | 'index';

const CATEGORIES: DesignCategory[] = ['all', 'brand', 'editorial', 'packaging'];

function getGallerySlot(index: number): { span: string; aspect: string } {
  const mod = index % 4;
  if (mod === 0) {
    return {
      span: 'md:col-span-7',
      aspect: 'aspect-[4/3] md:aspect-[16/11]',
    };
  }
  if (mod === 1) {
    return {
      span: 'md:col-span-5 md:mt-16',
      aspect: 'aspect-[4/3]',
    };
  }
  if (mod === 2) {
    return {
      span: 'md:col-span-5',
      aspect: 'aspect-[4/3]',
    };
  }
  return {
    span: 'md:col-span-7 md:mt-14',
    aspect: 'aspect-[4/3] md:aspect-[16/11]',
  };
}

interface GalleryPlateProps {
  work: DesignWork;
  index: number;
  title: string;
  categoryLabel: string;
  onOpen: (work: DesignWork) => void;
}

function GalleryPlate({
  work,
  index,
  title,
  categoryLabel,
  onOpen,
}: GalleryPlateProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.06);
  const slot = getGallerySlot(index);

  return (
    <article
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      className={['reveal-block min-w-0', slot.span].join(' ')}
    >
      <button
        type="button"
        onClick={() => onOpen(work)}
        className="group block w-full cursor-pointer text-left"
      >
        <div
          className={[
            'overflow-hidden rounded-[2px] bg-[var(--mat)]',
            slot.aspect,
          ].join(' ')}
        >
          <img
            src={work.image}
            alt={title}
            width={808}
            height={632}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.028]"
          />
        </div>

        <div className="mt-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="min-w-0 text-[15px] font-medium leading-[1.35] tracking-[-0.015em] text-[var(--ink)] transition-colors duration-[var(--dur-fast)] group-hover:text-[var(--accent)] sm:text-[16px]">
            {title}
          </h3>
          <span className="font-mono-tabular shrink-0 whitespace-nowrap text-[11px] text-[var(--ink-3)] sm:text-[12px]">
            {categoryLabel} · {work.year}
          </span>
        </div>
      </button>
    </article>
  );
}

export function DesignGallery() {
  const { t, pick } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<DesignCategory>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedWork, setSelectedWork] = useState<DesignWork | null>(null);
  const [hoveredWork, setHoveredWork] = useState<DesignWork | null>(null);
  const [previewWork, setPreviewWork] = useState<DesignWork | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const previewRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (viewMode !== 'index' || reducedMotion || !hoveredWork) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const tick = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;
      currentPos.current.x += dx * 0.14;
      currentPos.current.y += dy * 0.14;

      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${currentPos.current.x.toFixed(1)}px, ${currentPos.current.y.toFixed(1)}px, 0)`;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [viewMode, reducedMotion, hoveredWork]);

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

  const computeClampedPosition = (clientX: number, clientY: number) => {
    const plateWidth = 290;
    const plateHeight = 218;
    const offsetX = 28;
    const offsetY = -plateHeight * 0.5;
    const maxX = Math.max(16, window.innerWidth - plateWidth - 20);
    const maxY = Math.max(16, window.innerHeight - plateHeight - 20);

    const rawX =
      clientX + offsetX + plateWidth > window.innerWidth - 16
        ? clientX - plateWidth - 24
        : clientX + offsetX;
    const rawY = clientY + offsetY;

    return {
      x: Math.min(Math.max(16, rawX), maxX),
      y: Math.min(Math.max(16, rawY), maxY),
    };
  };

  const handleRowEnter = (
    work: DesignWork,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    setPreviewWork(work);
    setHoveredWork(work);
    if (reducedMotion) return;

    const pos = computeClampedPosition(event.clientX, event.clientY);
    targetPos.current = pos;
    if (!hoveredWork) {
      currentPos.current = pos;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
      }
    }
  };

  const handleRowMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    targetPos.current = computeClampedPosition(event.clientX, event.clientY);
  };

  const handleRowLeave = () => {
    setHoveredWork(null);
  };

  return (
    <section
      id="work"
      className="mx-auto max-w-[1400px] scroll-mt-16 px-5 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      {/* Top Hairline Section Header */}
      <div className="mb-10 flex flex-col gap-6 border-t border-[var(--rule)] pt-8 sm:mb-16 sm:pt-10 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="text-[clamp(1.75rem,3.6vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.032em] text-[var(--ink)]">
          {t.work.heading}
        </h2>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {/* Text-only category filters */}
          <div
            role="tablist"
            aria-label={t.work.heading}
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="work-collection"
                  onClick={() => {
                    setActiveCategory(category);
                    setHoveredWork(null);
                  }}
                  className={[
                    'inline-flex cursor-pointer items-baseline gap-1 border-b pb-1 text-[13px] font-medium whitespace-nowrap transition-colors duration-[var(--dur-fast)] sm:text-[14px]',
                    isActive
                      ? 'border-[var(--ink)] text-[var(--ink)]'
                      : 'border-transparent text-[var(--ink-3)] hover:text-[var(--ink)]',
                  ].join(' ')}
                >
                  <span>{t.work.filters[category]}</span>
                  <sup className="font-mono-tabular text-[10px] leading-none text-[var(--ink-3)]">
                    {counts[category]}
                  </sup>
                </button>
              );
            })}
          </div>

          {/* Desktop-only Grid / Index Switcher */}
          <div
            role="group"
            aria-label={`${t.work.viewGrid} / ${t.work.viewIndex}`}
            className="hidden items-center gap-3 border-l border-[var(--rule)] pl-6 lg:inline-flex"
          >
            <button
              type="button"
              onClick={() => {
                setViewMode('grid');
                setHoveredWork(null);
              }}
              aria-pressed={viewMode === 'grid'}
              className={[
                'font-mono-tabular cursor-pointer border-b pb-1 text-[12px] font-medium whitespace-nowrap transition-colors duration-[var(--dur-fast)]',
                viewMode === 'grid'
                  ? 'border-[var(--ink)] text-[var(--ink)]'
                  : 'border-transparent text-[var(--ink-3)] hover:text-[var(--ink)]',
              ].join(' ')}
            >
              {t.work.viewGrid}
            </button>
            <span className="select-none text-[12px] text-[var(--ink-3)]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              aria-pressed={viewMode === 'index'}
              className={[
                'font-mono-tabular cursor-pointer border-b pb-1 text-[12px] font-medium whitespace-nowrap transition-colors duration-[var(--dur-fast)]',
                viewMode === 'index'
                  ? 'border-[var(--ink)] text-[var(--ink)]'
                  : 'border-transparent text-[var(--ink-3)] hover:text-[var(--ink)]',
              ].join(' ')}
            >
              {t.work.viewIndex}
            </button>
          </div>
        </div>
      </div>

      {/* Exhibition Container */}
      <div id="work-collection" role="tabpanel">
        {/* Museum Gallery Grid (always shown on < lg, or when Grid mode active) */}
        <div
          className={[
            'grid-cols-1 gap-x-8 gap-y-12 sm:gap-y-20 md:grid-cols-12 lg:gap-x-12',
            viewMode === 'grid' ? 'grid' : 'grid lg:hidden',
          ].join(' ')}
        >
          {filteredWorks.map((work, idx) => (
            <GalleryPlate
              key={work.id}
              work={work}
              index={idx}
              title={pick(work.title)}
              categoryLabel={pick(work.categoryLabel)}
              onOpen={setSelectedWork}
            />
          ))}
        </div>

        {/* Desktop Index Archive View */}
        {viewMode === 'index' ? (
          <div
            className="hidden border-t border-[var(--rule)] lg:block"
            onMouseLeave={handleRowLeave}
          >
            {filteredWorks.map((work) => {
              const title = pick(work.title);
              const categoryLabel = pick(work.categoryLabel);
              return (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => {
                    setHoveredWork(null);
                    setSelectedWork(work);
                  }}
                  onMouseEnter={(event) => handleRowEnter(work, event)}
                  onMouseMove={handleRowMove}
                  className="group -mx-2 grid w-[calc(100%+1rem)] cursor-pointer grid-cols-[minmax(0,2.05fr)_minmax(0,0.95fr)_minmax(0,1.55fr)_56px_28px] items-baseline gap-6 rounded-[2px] border-b border-[var(--rule)] px-2 py-6 text-left transition-colors duration-[var(--dur-fast)] hover:bg-[var(--hover-wash)]"
                >
                  <span className="min-w-0 text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--ink)] transition-colors duration-[var(--dur-fast)] group-hover:text-[var(--accent)] xl:text-[26px]">
                    {title}
                  </span>
                  <span className="whitespace-nowrap text-[13px] text-[var(--ink-2)]">
                    {categoryLabel}
                  </span>
                  <span className="font-mono-tabular text-[12px] leading-[1.45] text-[var(--ink-3)]">
                    {work.tools.join(' · ')}
                  </span>
                  <span className="font-mono-tabular text-right text-[12px] text-[var(--ink-3)]">
                    {work.year}
                  </span>
                  <span
                    className="text-right text-[16px] text-[var(--ink-3)] transition-[transform,color] duration-[var(--dur-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Smooth Cursor-Following Floating Artwork Preview Plate (Index Mode, Desktop) */}
      {viewMode === 'index' && !reducedMotion && previewWork ? (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={[
            'pointer-events-none fixed top-0 left-0 z-30 hidden aspect-[4/3] w-[290px] overflow-hidden rounded-[2px] bg-[var(--mat)] transition-opacity duration-[var(--dur-fast)] ease-[var(--ease-expo)] lg:block',
            hoveredWork ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
          style={{ willChange: 'transform' }}
        >
          <img
            src={previewWork.image}
            alt=""
            width={808}
            height={632}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ) : null}

      <ProjectModal
        works={filteredWorks}
        activeWork={selectedWork}
        onSelectWork={setSelectedWork}
        onClose={() => setSelectedWork(null)}
      />
    </section>
  );
}
