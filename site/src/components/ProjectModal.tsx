import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { DesignWork } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

const CARD_HALOS: Record<DesignWork['category'], string> = {
  brand: '#3d82ff',
  editorial: '#f5b971',
  packaging: '#68d3a8',
};

export interface ProjectModalProps {
  works: DesignWork[];
  activeWork: DesignWork | null;
  onSelectWork: (work: DesignWork) => void;
  onClose: () => void;
}

export function ProjectModal({
  works,
  activeWork,
  onSelectWork,
  onClose,
}: ProjectModalProps) {
  const { t, pick } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  const currentIndex = activeWork
    ? works.findIndex((item) => item.id === activeWork.id)
    : -1;
  const hasMultiple = works.length > 1 && currentIndex !== -1;

  const goPrev = () => {
    if (!hasMultiple) return;
    onSelectWork(works[(currentIndex - 1 + works.length) % works.length]);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    onSelectWork(works[(currentIndex + 1) % works.length]);
  };

  const isOpen = activeWork !== null;

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        previousFocusRef.current?.focus({ preventScroll: true });
      }
      return;
    }
    wasOpenRef.current = true;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frameId = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus({ preventScroll: true }),
    );
    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!activeWork) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowLeft' && hasMultiple) {
        event.preventDefault();
        onSelectWork(works[(currentIndex - 1 + works.length) % works.length]);
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        event.preventDefault();
        onSelectWork(works[(currentIndex + 1) % works.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeWork, currentIndex, hasMultiple, works, onSelectWork, onClose]);

  if (!activeWork) return null;

  const title = pick(activeWork.title);
  const summary = pick(activeWork.summary);
  const categoryLabel = pick(activeWork.categoryLabel);
  const halo = CARD_HALOS[activeWork.category];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-sheet-title"
      aria-describedby="project-sheet-summary"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/68 p-0 backdrop-blur-xl sm:p-6"
    >
      <div className="relative flex h-[100dvh] w-full max-w-[1080px] flex-col overflow-hidden rounded-none border border-[var(--rule-strong)] bg-[var(--surface-strong)] text-[var(--text)] shadow-[0_32px_96px_rgba(0,0,0,0.58)] sm:h-auto sm:max-h-[90dvh] sm:rounded-[26px]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--rule)] px-5 py-4 sm:px-7">
          <div className="font-mono-tabular flex min-w-0 items-center gap-2.5 text-[11.5px] uppercase tracking-[0.1em] text-[var(--text-3)]">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: halo }}
            />
            <span>
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(works.length).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden truncate sm:inline">
              {categoryLabel} · {activeWork.year}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasMultiple ? (
              <div className="hidden items-center gap-1.5 pr-2 sm:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t.work.prev}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--rule-strong)] text-[var(--text)] hover:border-[var(--cobalt)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.work.next}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--rule-strong)] text-[var(--text)] hover:border-[var(--cobalt)]"
                >
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                </button>
              </div>
            ) : null}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t.work.close}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--rule-strong)] text-[var(--text)] hover:border-[var(--cobalt)]"
            >
              <X className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {/* Heyday-inspired Case Split */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          <div className="flex items-center justify-center bg-[var(--bg)]/60 p-5 sm:p-8 lg:col-span-7">
            <img
              src={activeWork.image}
              alt={title}
              style={{
                borderColor: `${halo}88`,
                boxShadow: `0 22px 60px rgba(0,0,0,0.45), 0 0 0 2px ${halo}55`,
              }}
              className="max-h-[46dvh] w-full rounded-[18px] border-2 object-contain lg:max-h-[64dvh]"
            />
          </div>

          <div className="flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-[var(--rule)]">
            <div>
              <h3
                id="project-sheet-title"
                className="m-0 text-[clamp(1.45rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--text)]"
              >
                {title}
              </h3>

              <p
                id="project-sheet-summary"
                className="mt-4 text-[14.5px] leading-[1.68] text-[var(--text-2)]"
              >
                {summary}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[var(--rule)] pt-5">
                <div>
                  <div className="font-mono-tabular text-[10.5px] uppercase tracking-[0.09em] text-[var(--text-3)]">
                    {t.work.year}
                  </div>
                  <div className="font-mono-tabular mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {activeWork.year}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tabular text-[10.5px] uppercase tracking-[0.09em] text-[var(--text-3)]">
                    {t.work.discipline}
                  </div>
                  <div className="mt-1.5 text-[14px] font-medium text-[var(--text)]">
                    {categoryLabel}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--rule)] pt-5">
                <div className="font-mono-tabular mb-2.5 text-[10.5px] uppercase tracking-[0.09em] text-[var(--text-3)]">
                  {t.work.tools}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeWork.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono-tabular rounded-full border border-[var(--rule-strong)] px-3 py-1 text-[11px] text-[var(--text-2)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={activeWork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3 rounded-full bg-[var(--cta-bg)] py-2.5 pr-2.5 pl-5 text-[13.5px] font-semibold text-[var(--cta-ink)]"
              >
                <span>{t.work.openBehance}</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--cobalt)] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </span>
              </a>

              {hasMultiple ? (
                <div className="flex items-center justify-between border-t border-[var(--rule)] pt-3 sm:hidden">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-[var(--text-2)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {t.work.prev}
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-[var(--text-2)]"
                  >
                    {t.work.next}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
