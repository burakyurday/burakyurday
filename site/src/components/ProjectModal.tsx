import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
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

    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!activeWork) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (
        event.key === 'ArrowLeft' &&
        works.length > 1 &&
        currentIndex !== -1
      ) {
        event.preventDefault();
        const prevIdx = (currentIndex - 1 + works.length) % works.length;
        onSelectWork(works[prevIdx]);
      } else if (
        event.key === 'ArrowRight' &&
        works.length > 1 &&
        currentIndex !== -1
      ) {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02081c]/70 p-0 backdrop-blur-md sm:p-6"
    >
      <div className="relative flex h-[100dvh] w-full max-w-[1040px] flex-col overflow-hidden rounded-none border border-white/24 bg-[#08163a]/94 text-white shadow-[0_32px_96px_rgba(2,10,38,0.7)] backdrop-blur-2xl sm:h-auto sm:max-h-[90dvh] sm:rounded-[24px]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-3.5 sm:px-7">
          <div className="font-mono-tabular flex min-w-0 items-center gap-3 text-[11.5px] text-white/65">
            {currentIndex !== -1 ? (
              <span className="whitespace-nowrap">
                {currentIndex + 1} / {works.length}
              </span>
            ) : null}
            <span className="hidden truncate sm:inline">
              {categoryLabel} · {activeWork.year}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {hasMultiple ? (
              <div className="hidden items-center gap-1 pr-2 sm:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t.work.prev}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/85 hover:bg-white/16"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.work.next}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/85 hover:bg-white/16"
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
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
          <div className="flex items-center justify-center bg-[#040c24]/72 p-5 sm:p-8 lg:col-span-7">
            <img
              src={activeWork.image}
              alt={title}
              className="max-h-[46dvh] w-full rounded-[14px] border border-white/12 object-contain lg:max-h-[64dvh]"
            />
          </div>

          <div className="flex flex-col justify-between gap-6 p-5 sm:p-8 lg:col-span-5 lg:border-l lg:border-white/12">
            <div>
              <h3
                id="project-sheet-title"
                className="m-0 text-[clamp(1.3rem,2.2vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-white"
              >
                {title}
              </h3>
              <p
                id="project-sheet-summary"
                className="mt-3.5 text-[14px] leading-[1.65] text-white/80"
              >
                {summary}
              </p>

              <dl className="mt-6 border-t border-white/12">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3">
                  <dt className="font-mono-tabular text-[11px] text-white/55">
                    {t.work.discipline}
                  </dt>
                  <dd className="text-right text-[13px] text-white">
                    {categoryLabel}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3">
                  <dt className="font-mono-tabular text-[11px] text-white/55">
                    {t.work.year}
                  </dt>
                  <dd className="font-mono-tabular text-right text-[13px] text-white">
                    {activeWork.year}
                  </dd>
                </div>
                <div className="flex flex-col gap-1.5 py-3">
                  <dt className="font-mono-tabular text-[11px] text-white/55">
                    {t.work.tools}
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {activeWork.tools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-tabular rounded-full border border-white/14 bg-white/[0.08] px-2.5 py-0.5 text-[11px] text-white/88"
                      >
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={activeWork.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3 rounded-full border border-white/30 bg-gradient-to-br from-[#428eff]/92 to-[#185ad6]/95 py-2.5 pr-2.5 pl-5 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(4,20,76,0.4)]"
              >
                <span>{t.work.openBehance}</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/18 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                </span>
              </a>

              {hasMultiple ? (
                <div className="flex items-center justify-between border-t border-white/10 pt-3 sm:hidden">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex cursor-pointer items-center gap-1 text-[13px] text-white/80"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {t.work.prev}
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex cursor-pointer items-center gap-1 text-[13px] text-white/80"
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
