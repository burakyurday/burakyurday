import React from 'react';
import { AlertCircle, Check, Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'obsidian';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonState = 'idle' | 'loading' | 'success' | 'error';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  state?: ButtonState;
  disabled?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
  title?: string;
  id?: string;
  'aria-label'?: string;
  'aria-pressed'?: boolean;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[13px] gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-[15px] gap-2',
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-accent)] text-[var(--color-on-accent)] border-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] hover:border-[var(--color-accent-hover)]',
  secondary:
    'bg-[var(--color-paper-card)] text-[var(--color-ink)] border-[var(--color-paper-border-strong)] hover:bg-[var(--color-paper-2)] hover:border-[var(--color-ink)]',
  ghost:
    'bg-transparent text-[var(--color-ink-secondary)] border-transparent hover:bg-[var(--color-paper-2)] hover:text-[var(--color-ink)]',
  obsidian:
    'bg-[var(--color-obsidian-2)] text-[var(--color-obsidian-text)] border-[var(--color-obsidian-border-strong)] hover:bg-[var(--color-obsidian-3)] hover:border-[var(--color-obsidian-text)]',
};

const STATE_OVERRIDE_CLASSES: Record<Exclude<ButtonState, 'idle'>, string> = {
  loading: 'opacity-85 cursor-wait pointer-events-none',
  success:
    'bg-[var(--color-success)] text-[var(--color-on-accent)] border-[var(--color-success)] hover:bg-[var(--color-success)] hover:border-[var(--color-success)]',
  error:
    'bg-[var(--color-error)] text-[var(--color-on-accent)] border-[var(--color-error)] hover:bg-[var(--color-error)] hover:border-[var(--color-error)]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  state = 'idle',
  disabled = false,
  href,
  target,
  rel,
  onClick,
  className = '',
  children,
  ariaLabel,
  type = 'button',
  title,
  id,
  'aria-label': ariaLabelAttr,
  'aria-pressed': ariaPressed,
  'aria-expanded': ariaExpanded,
  'aria-controls': ariaControls,
}: ButtonProps) {
  const isDisabled = disabled || state === 'loading';
  const resolvedAriaLabel = ariaLabel ?? ariaLabelAttr;

  const baseClasses = [
    'inline-flex items-center justify-center whitespace-nowrap select-none',
    'font-medium tracking-[-0.005em] border rounded-[var(--radius-control)]',
    'transition-[background-color,border-color,color,transform,opacity] duration-[var(--dur-fast)] ease-[var(--ease-out)]',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
    'active:scale-[0.98]',
    SIZE_CLASSES[size],
    state === 'idle' ? VARIANT_CLASSES[variant] : STATE_OVERRIDE_CLASSES[state],
    state === 'loading' ? VARIANT_CLASSES[variant] : '',
    disabled
      ? 'opacity-45 cursor-not-allowed pointer-events-none active:scale-100'
      : state === 'loading'
        ? ''
        : 'cursor-pointer',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const stateIcon =
    state === 'loading' ? (
      <Loader2 className="h-4 w-4 shrink-0 animate-spin" strokeWidth={1.75} aria-hidden="true" />
    ) : state === 'success' ? (
      <Check className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
    ) : state === 'error' ? (
      <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
    ) : null;

  const resolvedRel = target === '_blank' ? (rel ?? 'noopener noreferrer') : rel;

  if (href) {
    return (
      <a
        id={id}
        href={isDisabled ? undefined : href}
        target={target}
        rel={resolvedRel}
        onClick={isDisabled ? (e) => e.preventDefault() : onClick}
        className={baseClasses}
        aria-label={resolvedAriaLabel}
        aria-disabled={isDisabled || undefined}
        aria-busy={state === 'loading' || undefined}
        data-state={disabled ? 'disabled' : state}
        tabIndex={isDisabled ? -1 : undefined}
        title={title}
      >
        {stateIcon}
        {children}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={baseClasses}
      aria-label={resolvedAriaLabel}
      aria-busy={state === 'loading' || undefined}
      aria-pressed={ariaPressed}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      data-state={disabled ? 'disabled' : state}
      title={title}
    >
      {stateIcon}
      {children}
    </button>
  );
}

export type BadgeTone = 'paper' | 'obsidian' | 'accent';

export interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const BADGE_TONE_CLASSES: Record<BadgeTone, string> = {
  paper:
    'bg-[var(--color-paper-2)] text-[var(--color-ink-secondary)] border-[var(--color-paper-border)]',
  obsidian:
    'bg-[var(--color-obsidian-2)] text-[var(--color-obsidian-secondary)] border-[var(--color-obsidian-border)]',
  accent:
    'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)] border-[var(--color-paper-border)]',
};

export function Badge({ children, tone = 'paper', className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 whitespace-nowrap',
        'rounded-[8px] border px-2.5 py-1 text-xs font-medium leading-none',
        BADGE_TONE_CLASSES[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  );
}

export interface SectionHeadingProps {
  index: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  surface?: 'paper' | 'obsidian';
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  surface = 'paper',
  action,
  className = '',
}: SectionHeadingProps) {
  const isObsidian = surface === 'obsidian';

  return (
    <div
      className={[
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="min-w-0 max-w-2xl">
        <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span
            className={[
              'font-mono-tabular text-[13px] font-medium',
              isObsidian
                ? 'text-[var(--color-accent-on-dark)]'
                : 'text-[var(--color-accent-ink)]',
            ].join(' ')}
          >
            {index.trim().endsWith('/') ? index.trim() : `${index.trim()} /`}
          </span>
          {eyebrow ? (
            <span
              className={[
                'font-mono-tabular text-[13px]',
                isObsidian
                  ? 'text-[var(--color-obsidian-muted)]'
                  : 'text-[var(--color-ink-muted)]',
              ].join(' ')}
            >
              {eyebrow}
            </span>
          ) : null}
        </div>

        <h2
          className={[
            'font-display not-italic font-semibold tracking-[-0.025em] leading-[1.08]',
            'text-[clamp(1.875rem,3.6vw,3rem)] [overflow-wrap:anywhere] min-w-0',
            isObsidian
              ? 'text-[var(--color-obsidian-text)]'
              : 'text-[var(--color-ink)]',
          ].join(' ')}
        >
          {title}
        </h2>

        {subtitle ? (
          <p
            className={[
              'mt-3.5 text-[15px] sm:text-base leading-[1.6] max-w-[58ch]',
              isObsidian
                ? 'text-[var(--color-obsidian-secondary)]'
                : 'text-[var(--color-ink-secondary)]',
            ].join(' ')}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0 self-start md:self-end">{action}</div> : null}
    </div>
  );
}
