import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { DesignWork } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { Badge, Button } from './ui/Primitives';

export interface ProjectModalProps {
  work: DesignWork | null;
  onClose: () => void;
}

export function ProjectModal({ work, onClose }: ProjectModalProps) {
  const { t, pick } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!work) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus inside dialog cleanly after mount
    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [work, onClose]);

  if (!work) {
    return null;
  }

  const titleText = pick(work.title);
  const summaryText = pick(work.summary);
  const categoryText = pick(work.categoryLabel);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      aria-describedby="project-modal-summary"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 backdrop-blur-sm sm:p-6"
      style={{
        backgroundColor:
          'color-mix(in oklch, var(--color-obsidian) 76%, transparent)',
      }}
    >
      <div className="relative my-auto max-h-[92dvh] w-full max-w-[820px] overflow-y-auto rounded-[var(--radius-panel)] border border-[var(--color-paper-border-strong)] bg-[var(--color-paper-card)] text-[var(--color-ink)]">
        {/* Modal Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[var(--color-paper-border)] bg-[var(--color-paper-card)] px-5 py-4 sm:px-7">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <span className="font-mono-tabular text-xs font-medium text-[var(--color-accent-ink)]">
              {work.index} /
            </span>
            <span className="font-mono-tabular text-xs text-[var(--color-ink-muted)]">
              {work.year}
            </span>
            <Badge tone="paper">{categoryText}</Badge>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.design.modal.close}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-paper-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink)] transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:bg-[var(--color-paper-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Full Uncropped Artwork Stage */}
        <div className="flex items-center justify-center border-b border-[var(--color-paper-border)] bg-[var(--color-paper-2)] p-4 sm:p-6">
          <img
            src={work.image}
            alt={titleText}
            width={808}
            height={632}
            className="max-h-[56vh] w-full rounded-[var(--radius-control)] border border-[var(--color-paper-border)] object-contain"
          />
        </div>

        {/* Project Details & Actions */}
        <div className="space-y-6 p-5 sm:p-7">
          <div className="min-w-0">
            <h3
              id="project-modal-title"
              className="font-display not-italic min-w-0 text-2xl font-semibold leading-[1.16] tracking-[-0.025em] text-[var(--color-ink)] [overflow-wrap:anywhere] sm:text-[28px]"
            >
              {titleText}
            </h3>

            <p
              id="project-modal-summary"
              className="mt-3 max-w-[64ch] text-[15px] leading-[1.65] text-[var(--color-ink-secondary)] sm:text-base"
            >
              {summaryText}
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-5 border-t border-[var(--color-paper-border)] pt-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <dt className="font-mono-tabular text-xs text-[var(--color-ink-muted)]">
                  {t.design.modal.yearLabel}
                </dt>
                <dd className="font-mono-tabular mt-1.5 text-sm font-medium text-[var(--color-ink)]">
                  {work.year}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tabular text-xs text-[var(--color-ink-muted)]">
                  {t.design.modal.categoryLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[var(--color-ink)]">
                  {categoryText}
                </dd>
              </div>
            </div>

            <div>
              <dt className="font-mono-tabular text-xs text-[var(--color-ink-muted)]">
                {t.design.modal.toolsLabel}
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {work.tools.map((tool) => (
                  <Badge key={tool} tone="paper" className="font-mono-tabular">
                    {tool}
                  </Badge>
                ))}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-paper-border)] pt-5">
            <Button variant="ghost" size="md" onClick={onClose}>
              {t.design.modal.close}
            </Button>

            <Button
              href={work.url}
              target="_blank"
              variant="primary"
              size="md"
            >
              <span>{t.design.modal.viewOnBehance}</span>
              <ExternalLink
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
