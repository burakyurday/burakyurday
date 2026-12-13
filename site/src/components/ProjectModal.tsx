import { useEffect, useRef } from 'react';
import type { DesignWork } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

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
    const prevIdx = (currentIndex - 1 + works.length) % works.length;
    onSelectWork(works[prevIdx]);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    const nextIdx = (currentIndex + 1) % works.length;
    onSelectWork(works[nextIdx]);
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

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!activeWork) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && works.length > 1 && currentIndex !== -1) {
        event.preventDefault();
        const prevIdx = (currentIndex - 1 + works.length) % works.length;
        onSelectWork(works[prevIdx]);
      } else if (event.key === 'ArrowRight' && works.length > 1 && currentIndex !== -1) {
        event.preventDefault();
        const nextIdx = (currentIndex + 1) % works.length;
        onSelectWork(works[nextIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeWork, currentIndex, works, onSelectWork, onClose]);

  if (!activeWork) {
    return null;
  }

  const title = pick(activeWork.title);
  const summary = pick(activeWork.summary);
  const categoryLabel = pick(activeWork.categoryLabel);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-sheet-title"
      aria-describedby="project-sheet-summary"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-0 backdrop-blur-xs sm:p-6 lg:p-10"
      style={{
        backgroundColor: 'color-mix(in oklch, var(--ink) 55%, transparent)',
      }}
    >
      <div className="relative flex h-[100dvh] w-full max-w-[1080px] flex-col overflow-y-auto rounded-none bg-[var(--bg)] text-[var(--ink)] sm:h-auto sm:max-h-[90dvh] sm:rounded-[2px]">
        {/* Sheet Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--rule)] bg-[var(--bg)] px-5 py-4 sm:px-8">
          <div className="font-mono-tabular flex min-w-0 items-center gap-3 text-[12px] text-[var(--ink-3)]">
            {currentIndex !== -1 ? (
              <span className="whitespace-nowrap">
                {currentIndex + 1} / {works.length}
              </span>
            ) : null}
            <span className="hidden truncate sm:inline">
              {categoryLabel} · {activeWork.year}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-5">
            {hasMultiple ? (
              <div className="hidden items-center gap-3 border-r border-[var(--rule)] pr-5 text-[13px] sm:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  className="cursor-pointer whitespace-nowrap text-[var(--ink-2)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--ink)]"
                >
                  ← {t.work.prev}
                </button>
                <span className="select-none text-[var(--rule-strong)]" aria-hidden="true">
                  /
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="cursor-pointer whitespace-nowrap text-[var(--ink-2)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--ink)]"
                >
                  {t.work.next} →
                </button>
              </div>
            ) : null}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[36px] cursor-pointer items-center px-1 whitespace-nowrap text-[13px] font-medium text-[var(--ink)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--accent)]"
            >
              {t.work.close}
            </button>
          </div>
        </div>

        {/* Split Detail Body */}
        <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
          {/* Uncropped Artwork Mount */}
          <div className="flex items-center justify-center bg-[var(--mat)] p-5 sm:p-8 lg:col-span-7 lg:p-10">
            <img
              src={activeWork.image}
              alt={title}
              width={808}
              height={632}
              className="max-h-[46dvh] w-full rounded-[2px] object-contain lg:max-h-[66dvh]"
            />
          </div>

          {/* Editorial Details Column */}
          <div className="flex flex-col justify-between gap-8 p-5 sm:p-8 lg:col-span-5 lg:border-l lg:border-[var(--rule)] lg:p-10">
            <div className="min-w-0">
              <h3
                id="project-sheet-title"
                className="text-[clamp(1.375rem,2.4vw,1.875rem)] font-medium leading-[1.16] tracking-[-0.028em] text-[var(--ink)]"
              >
                {title}
              </h3>

              <p
                id="project-sheet-summary"
                className="mt-4 text-[15px] leading-[1.65] text-[var(--ink-2)]"
              >
                {summary}
              </p>

              <dl className="mt-8 border-t border-[var(--rule)]">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-3.5">
                  <dt className="font-mono-tabular shrink-0 text-[11px] text-[var(--ink-3)]">
                    {t.work.discipline}
                  </dt>
                  <dd className="text-right text-[13px] text-[var(--ink)]">
                    {categoryLabel}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-3.5">
                  <dt className="font-mono-tabular shrink-0 text-[11px] text-[var(--ink-3)]">
                    {t.work.year}
                  </dt>
                  <dd className="font-mono-tabular text-right text-[13px] text-[var(--ink)]">
                    {activeWork.year}
                  </dd>
                </div>

                <div className="flex flex-col gap-1.5 border-b border-[var(--rule)] py-3.5">
                  <dt className="font-mono-tabular text-[11px] text-[var(--ink-3)]">
                    {t.work.tools}
                  </dt>
                  <dd className="font-mono-tabular text-[12px] leading-[1.55] text-[var(--ink-2)]">
                    {activeWork.tools.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href={activeWork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-3 rounded-[2px] bg-[var(--ink)] px-5 py-3 text-[14px] font-medium whitespace-nowrap text-[var(--bg)] transition-colors duration-[var(--dur-fast)] hover:bg-[var(--accent)]"
              >
                <span>{t.work.openBehance}</span>
                <span aria-hidden="true">↗</span>
              </a>

              {hasMultiple ? (
                <div className="flex items-center justify-between border-t border-[var(--rule)] pt-3 text-[13px] sm:hidden">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap text-[var(--ink-2)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--ink)]"
                  >
                    ← {t.work.prev}
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap text-[var(--ink-2)] transition-colors duration-[var(--dur-fast)] hover:text-[var(--ink)]"
                  >
                    {t.work.next} →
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
