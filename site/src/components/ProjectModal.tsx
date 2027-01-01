import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from '@phosphor-icons/react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 backdrop-blur-md sm:p-6"
    >
      <div className="relative flex h-[100dvh] w-full max-w-[1100px] flex-col overflow-hidden rounded-none border border-[var(--rule-strong)] bg-[var(--surface-strong)] text-[var(--text)] sm:h-auto sm:max-h-[90dvh] sm:rounded-[var(--radius-card)]">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--rule)] px-5 py-4 sm:px-7">
          <div className="font-mono-tabular flex min-w-0 items-center gap-3 text-[12px] text-[var(--text-3)]">
            <span>
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(works.length).padStart(2, '0')}
            </span>
            <span className="hidden truncate sm:inline">
              {categoryLabel}, {activeWork.year}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasMultiple ? (
              <div className="hidden items-center gap-1.5 pr-2 sm:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t.work.prev}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--rule)] text-[var(--text-2)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--text)]"
                >
                  <ArrowLeft size={15} weight="light" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.work.next}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--rule)] text-[var(--text-2)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--text)]"
                >
                  <ArrowRight size={15} weight="light" />
                </button>
              </div>
            ) : null}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t.work.close}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--rule)] text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              <X size={16} weight="light" />
            </button>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          <div className="flex items-center justify-center bg-[var(--bg)] p-5 sm:p-8 lg:col-span-7">
            <img
              src={activeWork.image}
              alt={title}
              className="max-h-[46dvh] w-full rounded-[8px] object-contain lg:max-h-[64dvh]"
            />
          </div>

          <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-[var(--rule)]">
            <div>
              <h3
                id="project-sheet-title"
                className="m-0 text-[clamp(1.4rem,2.4vw,1.95rem)] font-medium leading-[1.16] tracking-[-0.03em] text-[var(--text)]"
              >
                {title}
              </h3>

              <p
                id="project-sheet-summary"
                className="mt-4 text-[14.5px] leading-[1.68] text-[var(--text-2)]"
              >
                {summary}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--rule)] pt-5">
                <div>
                  <div className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-[var(--text-3)]">
                    {t.work.year}
                  </div>
                  <div className="font-mono-tabular mt-1 text-[20px] font-medium text-[var(--text)]">
                    {activeWork.year}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-[var(--text-3)]">
                    {t.work.discipline}
                  </div>
                  <div className="mt-1.5 text-[14px] text-[var(--text)]">
                    {categoryLabel}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--rule)] pt-5">
                <div className="font-mono-tabular mb-2 text-[11px] uppercase tracking-[0.08em] text-[var(--text-3)]">
                  {t.work.tools}
                </div>
                <div className="text-[13.5px] text-[var(--text-2)]">
                  {activeWork.tools.join(', ')}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={activeWork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-5 py-3 text-[13.5px] font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-90"
              >
                <span>{t.work.openBehance}</span>
                <ArrowUpRight size={15} weight="light" />
              </a>

              {hasMultiple ? (
                <div className="flex items-center justify-between border-t border-[var(--rule)] pt-3 sm:hidden">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-[var(--text-2)]"
                  >
                    <ArrowLeft size={14} weight="light" />
                    {t.work.prev}
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] text-[var(--text-2)]"
                  >
                    {t.work.next}
                    <ArrowRight size={14} weight="light" />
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
