import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from '@phosphor-icons/react';
import {
  CERTIFICATIONS,
  LANGUAGES_SPOKEN,
  PROFILE,
  TIMELINE_ITEMS,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

export function AboutTimeline() {
  const { t, pick } = useLanguage();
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
      <section
        id="about"
        className="w-full scroll-mt-20 border-t border-[var(--rule)] px-5 py-[89px] sm:px-8 lg:py-[144px]"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-[55px] flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="m-0 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.036em] text-[var(--text)]">
              {t.about.heading}
            </h2>

            <a
              href={PROFILE.links.agency}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--text-2)] transition-colors hover:text-[var(--accent)]"
            >
              <span>{t.about.agencyLinkLabel}</span>
              <ArrowUpRight size={15} weight="light" />
            </a>
          </div>

          <div className="golden-split-reverse items-start">
            {/* Left (61.8%): Experience & Education */}
            <div className="flex flex-col gap-[34px]">
              {TIMELINE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-2 border-t border-[var(--rule)] pt-[21px] sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-mono-tabular text-[12px] text-[var(--text-3)] sm:col-span-4">
                    {pick(item.period)}
                  </div>
                  <div className="sm:col-span-8">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="text-[16px] font-medium text-[var(--text)]">
                        {pick(item.role)}
                      </span>
                      <span className="text-[14px] text-[var(--text-2)]">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
                          >
                            {item.organization}
                          </a>
                        ) : (
                          item.organization
                        )}
                      </span>
                    </div>
                    <p className="mt-2 mb-0 max-w-[56ch] text-[14px] leading-[1.65] text-[var(--text-2)]">
                      {pick(item.summary)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right (38.2%): Quiet Typographic Dossier */}
            <div className="flex flex-col gap-[55px] lg:pl-6">
              <div className="border-t border-[var(--rule)] pt-[21px]">
                <h3 className="font-mono-tabular m-0 mb-[21px] text-[11.5px] uppercase tracking-[0.14em] text-[var(--text-3)]">
                  {t.about.certsTitle}
                </h3>
                <div className="flex flex-col gap-4">
                  {CERTIFICATIONS.map((c) => (
                    <div key={c.id}>
                      <div className="text-[14px] font-medium text-[var(--text)]">
                        {pick(c.title)}
                      </div>
                      <div className="font-mono-tabular mt-0.5 text-[11.5px] text-[var(--text-3)]">
                        {c.issuer}, {pick(c.date)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--rule)] pt-[21px]">
                <h3 className="font-mono-tabular m-0 mb-[21px] text-[11.5px] uppercase tracking-[0.14em] text-[var(--text-3)]">
                  {t.about.langsTitle}
                </h3>
                <div className="flex flex-col gap-3">
                  {LANGUAGES_SPOKEN.map((lang) => (
                    <div
                      key={lang.name.en}
                      className="flex items-center justify-between text-[14px]"
                    >
                      <span className="font-medium text-[var(--text)]">
                        {pick(lang.name)}
                      </span>
                      <span className="font-mono-tabular text-[12px] text-[var(--text-2)]">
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

      <footer
        id="contact"
        className="w-full scroll-mt-20 border-t border-[var(--rule)] px-5 pt-[89px] pb-[55px] sm:px-8 lg:pt-[144px]"
      >
        <div className="mx-auto max-w-[1400px]">
          <h2 className="m-0 max-w-[15ch] text-[clamp(2.4rem,6vw,5.2rem)] font-medium leading-[1.03] tracking-[-0.04em] text-[var(--text)]">
            {t.contact.heading}
          </h2>

          <div className="mt-[34px] flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--accent)] px-6 py-3 text-[14px] font-medium text-[var(--accent-ink)] transition-transform duration-200 hover:opacity-92 active:scale-[0.98]"
            >
              <span>{t.contact.sendEmail}</span>
              <ArrowUpRight size={16} weight="light" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[var(--rule-strong)] px-5 py-3 text-[13.5px] font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] active:scale-[0.98]"
            >
              {copied ? (
                <Check size={15} weight="light" />
              ) : (
                <Copy size={15} weight="light" />
              )}
              <span>{copied ? t.contact.copied : PROFILE.email}</span>
            </button>
          </div>

          <div className="mt-[89px] flex flex-col justify-between gap-6 border-t border-[var(--rule)] pt-[21px] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[13.5px] font-medium text-[var(--text-2)]">
              <a
                href={PROFILE.links.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                Behance
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                Instagram
              </a>
              <a
                href={PROFILE.links.agency}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                Mutfak Ajans
              </a>
            </div>

            <span className="font-mono-tabular text-[12px] text-[var(--text-3)]">
              {t.contact.rights}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
