import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import {
  CERTIFICATIONS,
  LANGUAGES_SPOKEN,
  PROFILE,
  TIMELINE_ITEMS,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { useIzmirTime } from '../hooks/useIzmirTime';

export function AboutTimeline() {
  const { t, pick } = useLanguage();
  const timeStr = useIzmirTime(true);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      {/* Minimal Experience & Education Section */}
      <section
        id="about"
        className="w-full border-t border-[var(--rule)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-3)]">
                {t.about.experienceTitle}
              </span>
              <h2 className="m-0 mt-2 text-[clamp(2rem,4vw,3.1rem)] font-medium tracking-[-0.032em] text-[var(--text)]">
                {t.about.heading}
              </h2>
            </div>

            <a
              href={PROFILE.links.agency}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-surface inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium text-[var(--text)] transition-colors hover:border-[var(--cobalt)]"
            >
              <span>{t.about.agencyLinkLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Timeline */}
            <div className="lg:col-span-8">
              {TIMELINE_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  className={`grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6 ${
                    idx === 0 ? 'border-t border-[var(--rule)]' : ''
                  } border-b border-[var(--rule)]`}
                >
                  <div className="font-mono-tabular text-[12px] text-[var(--cobalt)] sm:col-span-3">
                    {pick(item.period)}
                  </div>
                  <div className="sm:col-span-9">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[16px] font-semibold text-[var(--text)]">
                        {pick(item.role)}
                      </span>
                      <span className="text-[var(--text-3)]">·</span>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[14.5px] font-medium text-[var(--text-2)] hover:text-[var(--cobalt)]"
                        >
                          {item.organization}
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                        </a>
                      ) : (
                        <span className="text-[14.5px] text-[var(--text-2)]">
                          {item.organization}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 mb-0 text-[14px] leading-[1.65] text-[var(--text-2)]">
                      {pick(item.summary)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Certs & Languages */}
            <div className="flex flex-col gap-6 lg:col-span-4">
              <div className="rounded-[20px] border border-[var(--rule)] bg-[var(--surface)] p-6">
                <h3 className="m-0 mb-4 text-[14px] font-semibold uppercase tracking-[0.06em] text-[var(--text-3)]">
                  {t.about.certsTitle}
                </h3>
                <div className="flex flex-col gap-3">
                  {CERTIFICATIONS.map((c) => (
                    <div key={c.id} className="border-b border-[var(--rule)] pb-3 last:border-b-0 last:pb-0">
                      <div className="text-[13.5px] font-medium text-[var(--text)]">
                        {pick(c.title)}
                      </div>
                      <div className="font-mono-tabular mt-0.5 text-[11px] text-[var(--text-3)]">
                        {c.issuer} · {pick(c.date)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[20px] border border-[var(--rule)] bg-[var(--surface)] p-6">
                <h3 className="m-0 mb-4 text-[14px] font-semibold uppercase tracking-[0.06em] text-[var(--text-3)]">
                  {t.about.langsTitle}
                </h3>
                <div className="flex flex-col gap-2.5">
                  {LANGUAGES_SPOKEN.map((lang) => (
                    <div
                      key={lang.name.en}
                      className="flex items-center justify-between text-[13.5px]"
                    >
                      <span className="font-medium text-[var(--text)]">
                        {pick(lang.name)}
                      </span>
                      <span className="font-mono-tabular text-[11.5px] text-[var(--cobalt)]">
                        {pick(lang.level)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Dramatic Cobalt Horizon Footer */}
      <footer
        id="contact"
        className="relative overflow-hidden border-t border-[var(--rule)] px-5 pt-24 pb-10 sm:px-8 lg:px-12 lg:pt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] bg-[radial-gradient(ellipse_75%_80%_at_50%_100%,rgba(47,123,255,0.28)_0%,transparent_72%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="font-mono-tabular mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[var(--text-3)]">
            <span className="h-2 w-2 rounded-full bg-[#4ade9d] shadow-[0_0_10px_rgba(74,222,157,0.85)]" />
            <span>{t.contact.availability}</span>
          </div>

          <h2 className="m-0 max-w-[16ch] text-[clamp(2.4rem,6vw,5.2rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[var(--text)]">
            {t.contact.statement}
          </h2>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--cta-bg)] py-2.5 pr-2.5 pl-6 text-[14px] font-semibold text-[var(--cta-ink)] shadow-[0_14px_34px_rgba(0,0,0,0.24)] transition-transform duration-200 active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.7} />
              <span>{t.contact.sendEmail}</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--cobalt)] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="pill-surface inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-medium text-[var(--text)] transition-colors hover:border-[var(--cobalt)]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#4ade9d]" strokeWidth={2} />
              ) : (
                <Copy className="h-4 w-4 opacity-75" strokeWidth={1.6} />
              )}
              <span>{copied ? t.contact.copied : PROFILE.email}</span>
            </button>
          </div>

          <div className="mt-20 flex flex-col justify-between gap-6 border-t border-[var(--rule)] pt-7 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] font-medium text-[var(--text-2)]">
              <a
                href={PROFILE.links.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text)]"
              >
                Behance ↗
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text)]"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text)]"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.links.agency}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text)]"
              >
                Mutfak Ajans ↗
              </a>
            </div>

            <div className="font-mono-tabular flex items-center gap-4 text-[12px] text-[var(--text-3)]">
              <span>
                {t.contact.localTime} {timeStr}
              </span>
              <span>{t.contact.rights}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
