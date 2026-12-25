import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { useIzmirTime } from '../hooks/useIzmirTime';

export interface ContactViewProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function ContactView({ copied, onCopyEmail }: ContactViewProps) {
  const { t } = useLanguage();
  const timeStr = useIzmirTime(true);

  const channels = [
    {
      label: 'Mutfak Ajans',
      sub: 'mutfakajans.com.tr',
      href: PROFILE.links.agency,
    },
    {
      label: 'Behance',
      sub: '@burakyurdayy',
      href: PROFILE.links.behance,
    },
    {
      label: 'GitHub',
      sub: '@burakyurday',
      href: PROFILE.links.github,
    },
    {
      label: 'LinkedIn',
      sub: 'in/burakyurday',
      href: PROFILE.links.linkedin,
    },
  ];

  return (
    <div className="panel-enter mx-auto flex w-full max-w-[1040px] flex-col px-4 pt-16 pb-16 sm:px-7 lg:px-10 lg:pt-[clamp(36px,7vh,72px)]">
      <div className="font-mono-tabular mb-3 flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.12em] text-white/75">
        <span className="inline-flex items-center gap-1.5 text-[#aef7d6]">
          <span className="h-2 w-2 rounded-full bg-[var(--green)] shadow-[0_0_8px_rgba(74,222,157,0.85)]" />
          {t.contact.availability}
        </span>
        <span className="opacity-40">·</span>
        <span>
          {t.contact.localTime} {timeStr}
        </span>
      </div>

      <h1 className="m-0 text-[clamp(2.25rem,4.8vw,3.75rem)] font-light leading-[1.08] tracking-[-0.032em] text-white">
        {t.contact.statement}
      </h1>
      <p className="mt-3 mb-8 max-w-[56ch] text-[15px] leading-[1.65] text-white/80">
        {t.contact.intro}
      </p>

      {/* Primary Direct Email Card */}
      <div className="double-bezel mb-5">
        <div className="double-bezel-inner flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="min-w-0">
            <div className="font-mono-tabular mb-1.5 text-[10.5px] uppercase tracking-[0.1em] text-[#f5c38b]">
              {t.contact.emailCardTitle}
            </div>
            <div className="truncate text-[clamp(1.15rem,2.4vw,1.65rem)] font-semibold tracking-[-0.02em] text-white">
              {PROFILE.email}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/22 bg-white/10 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-white/18"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[var(--green)]" strokeWidth={1.9} />
              ) : (
                <Copy className="h-4 w-4" strokeWidth={1.6} />
              )}
              <span>{copied ? t.contact.copied : t.contact.copy}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-gradient-to-br from-[#428eff]/92 to-[#185ad6]/95 py-2.5 pr-2.5 pl-5 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(4,20,76,0.4)] transition-transform duration-200 active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.7} />
              <span>{t.contact.sendEmail}</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/18 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Platform Links */}
      <div className="font-mono-tabular mb-3 mt-3 text-[10.5px] uppercase tracking-[0.1em] text-white/58">
        {t.contact.linksTitle}
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {channels.map((ch) => (
          <a
            key={ch.label}
            href={ch.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group flex items-center justify-between rounded-[16px] px-5 py-4"
          >
            <div>
              <div className="text-[15px] font-semibold text-white">
                {ch.label}
              </div>
              <div className="font-mono-tabular mt-0.5 text-[12px] text-white/65">
                {ch.sub}
              </div>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
            </span>
          </a>
        ))}
      </div>

      <footer className="font-mono-tabular mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-5 text-[11.5px] text-white/55">
        <span>{t.contact.rights}</span>
        <span>{t.contact.localTime}</span>
      </footer>
    </div>
  );
}
