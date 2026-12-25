import { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  ChevronRight,
  Code2,
  Globe,
  LayoutGrid,
  Search,
} from 'lucide-react';
import {
  DESIGN_WORKS,
  PROFILE,
  SOFTWARE_PROJECTS,
  type DesignWork,
} from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { useIzmirTime } from '../hooks/useIzmirTime';
import type { NavTab } from '../i18n/translations';

export interface HomeDashboardProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenWork: (work: DesignWork) => void;
  onCopyEmail: () => void;
}

export function HomeDashboard({
  onSelectTab,
  onOpenWork,
  onCopyEmail,
}: HomeDashboardProps) {
  const { locale, t, pick } = useLanguage();
  const timeStr = useIzmirTime(false);
  const [query, setQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const hour = Number(
    new Intl.DateTimeFormat('tr-TR', {
      hour: '2-digit',
      hour12: false,
      timeZone: 'Europe/Istanbul',
    }).format(new Date()),
  );

  const greeting =
    hour >= 5 && hour < 12
      ? t.home.greetings.morning
      : hour >= 12 && hour < 18
        ? t.home.greetings.afternoon
        : hour >= 18 && hour < 23
          ? t.home.greetings.evening
          : t.home.greetings.night;

  const dateLabel = new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
    timeZone: 'Europe/Istanbul',
  })
    .format(new Date())
    .toLocaleUpperCase(locale === 'tr' ? 'tr-TR' : 'en-GB');

  const latestWork = DESIGN_WORKS[0];
  const editorialCards = [DESIGN_WORKS[0], DESIGN_WORKS[1], DESIGN_WORKS[3]];

  const normalized = query.trim().toLocaleLowerCase('tr-TR');

  const workMatches = useMemo(() => {
    if (!normalized) return [];
    return DESIGN_WORKS.filter((w) =>
      `${pick(w.title)} ${pick(w.categoryLabel)} ${w.tools.join(' ')}`
        .toLocaleLowerCase('tr-TR')
        .includes(normalized),
    ).slice(0, 4);
  }, [normalized, pick]);

  const codeMatches = useMemo(() => {
    if (!normalized) return [];
    return SOFTWARE_PROJECTS.filter((p) =>
      `${p.name} ${pick(p.tagline)} ${p.stack.join(' ')}`
        .toLocaleLowerCase('tr-TR')
        .includes(normalized),
    ).slice(0, 3);
  }, [normalized, pick]);

  return (
    <div className="panel-enter mx-auto w-full max-w-[1120px] px-4 pt-16 pb-14 sm:px-7 lg:px-10 lg:pt-[clamp(36px,6.2vh,64px)]">
      {/* Eyebrow date & live İzmir clock */}
      <div className="font-mono-tabular mb-3.5 flex flex-wrap items-center gap-2.5 text-[11px] tracking-[0.12em] text-white/82">
        <span>{dateLabel}</span>
        <span className="opacity-45">·</span>
        <span>{timeStr} İZMİR</span>
        <span className="hidden opacity-45 sm:inline">·</span>
        <span className="hidden text-[#f5c38b] sm:inline">{t.home.roleMeta}</span>
      </div>

      {/* Big light-weight greeting */}
      <h1 className="m-0 text-[clamp(2.25rem,5vw,3.9rem)] font-light leading-[1.06] tracking-[-0.032em] text-white drop-shadow-[0_6px_28px_rgba(4,18,66,0.34)]">
        {greeting}
      </h1>
      <p className="mt-2.5 mb-7 text-[clamp(1rem,1.8vw,1.35rem)] font-normal tracking-[-0.012em] text-white/84">
        {t.home.sub}
      </p>

      {/* Unified Command Search Pill (matches reference screenshot) */}
      <div className="relative mb-9 max-w-[490px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (workMatches[0]) {
              onOpenWork(workMatches[0]);
              setOpenDropdown(false);
            } else if (codeMatches[0]) {
              window.open(codeMatches[0].url, '_blank', 'noopener,noreferrer');
              setOpenDropdown(false);
            } else {
              onSelectTab('work');
            }
          }}
          className="glass-command flex items-center gap-3 rounded-[15px] py-3 pr-3.5 pl-4"
        >
          <Search className="h-[18px] w-[18px] shrink-0 text-white/80" strokeWidth={1.6} />
          <input
            ref={inputRef}
            id="home-command-input"
            type="text"
            value={query}
            onFocus={() => setOpenDropdown(true)}
            onBlur={() => setTimeout(() => setOpenDropdown(false), 160)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpenDropdown(true);
            }}
            placeholder={t.home.searchPlaceholder}
            className="w-full min-w-0 bg-transparent text-[14.5px] text-white outline-none placeholder:text-white/68"
          />
          <kbd className="font-mono-tabular shrink-0 rounded-[7px] border border-white/18 bg-white/14 px-2 py-0.5 text-[11px] text-white/90">
            ⌘K
          </kbd>
        </form>

        {openDropdown && normalized.length > 0 ? (
          <div className="absolute right-0 left-0 top-[calc(100%+8px)] z-30 max-h-[340px] overflow-y-auto rounded-[16px] border border-white/24 bg-[#08163a]/94 p-2 shadow-[0_24px_56px_rgba(2,10,38,0.58)] backdrop-blur-2xl">
            {workMatches.length === 0 && codeMatches.length === 0 ? (
              <div className="px-3 py-4 text-[13px] text-white/65">
                {t.command.empty}
              </div>
            ) : (
              <>
                {workMatches.length > 0 ? (
                  <div className="mb-2">
                    <div className="font-mono-tabular px-2.5 pt-1 pb-1 text-[10px] uppercase tracking-[0.09em] text-white/52">
                      {t.command.groupWorks}
                    </div>
                    {workMatches.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          onOpenWork(w);
                          setOpenDropdown(false);
                        }}
                        className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13.5px] text-white hover:bg-white/10"
                      >
                        <img
                          src={w.image}
                          alt=""
                          className="h-7 w-9 rounded-md border border-white/15 object-cover"
                        />
                        <span className="truncate">{pick(w.title)}</span>
                        <span className="font-mono-tabular ml-auto text-[10.5px] text-white/55">
                          {w.year}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}

                {codeMatches.length > 0 ? (
                  <div>
                    <div className="font-mono-tabular px-2.5 pt-1 pb-1 text-[10px] uppercase tracking-[0.09em] text-white/52">
                      {t.command.groupCode}
                    </div>
                    {codeMatches.map((p) => (
                      <a
                        key={p.id}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseDown={(e) => e.preventDefault()}
                        className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13.5px] text-white hover:bg-white/10"
                      >
                        <Code2 className="h-4 w-4 text-[#68b5ff]" strokeWidth={1.6} />
                        <span className="truncate">{p.name}</span>
                        <span className="font-mono-tabular ml-auto text-[10.5px] text-white/55">
                          {p.stack[0]}
                        </span>
                      </a>
                    ))}
                  </div>
                ) : null}
              </>
            )}
          </div>
        ) : null}
      </div>

      {/* 3 Horizontal Quick-Launch Glass Cards */}
      <div className="mb-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onSelectTab('work')}
          className="glass-card flex cursor-pointer items-center gap-3.5 rounded-[16px] p-2.5 pr-4 text-left"
        >
          <img
            src={DESIGN_WORKS[0].image}
            alt=""
            className="h-[54px] w-[82px] shrink-0 rounded-[10px] border border-white/15 object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[14.5px] font-semibold text-white">
              <LayoutGrid className="h-3.5 w-3.5 opacity-85" strokeWidth={1.7} />
              <span className="truncate">{t.nav.work}</span>
            </div>
            <div className="mt-0.5 truncate text-[12px] text-white/70">
              {t.home.quickWorkSub}
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-white/55" strokeWidth={1.7} />
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('code')}
          className="glass-card flex cursor-pointer items-center gap-3.5 rounded-[16px] p-2.5 pr-4 text-left"
        >
          <img
            src="/assets/cover-ai.webp"
            alt=""
            className="h-[54px] w-[82px] shrink-0 rounded-[10px] border border-white/15 object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[14.5px] font-semibold text-white">
              <Code2 className="h-3.5 w-3.5 opacity-85" strokeWidth={1.7} />
              <span className="truncate">{t.nav.code}</span>
            </div>
            <div className="mt-0.5 truncate text-[12px] text-white/70">
              {t.home.quickCodeSub}
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-white/55" strokeWidth={1.7} />
        </button>

        <a
          href={PROFILE.links.agency}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card flex items-center gap-3.5 rounded-[16px] p-2.5 pr-4 text-left"
        >
          <img
            src="/assets/hero-sky.webp"
            alt=""
            className="h-[54px] w-[82px] shrink-0 rounded-[10px] border border-white/15 object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[14.5px] font-semibold text-white">
              <Globe className="h-3.5 w-3.5 opacity-85" strokeWidth={1.7} />
              <span className="truncate">Mutfak Ajans</span>
            </div>
            <div className="mt-0.5 truncate text-[12px] text-white/70">
              {t.home.quickAgencySub}
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-white/55" strokeWidth={1.7} />
        </a>
      </div>

      {/* Full-width "Son çalışmadan" strip */}
      <button
        type="button"
        onClick={() => onOpenWork(latestWork)}
        className="glass-card mb-9 flex w-full cursor-pointer items-center gap-3.5 rounded-[16px] px-5 py-3.5 text-left"
      >
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-white/90">
          <Bookmark className="h-4 w-4" strokeWidth={1.6} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] text-white/68">
            {t.home.latestEyebrow} · {pick(latestWork.categoryLabel)} · {latestWork.year}
          </div>
          <div className="truncate text-[14.5px] font-semibold text-white">
            {pick(latestWork.title)}
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-white/55" strokeWidth={1.7} />
      </button>

      {/* "Senin için" 3 Editorial Photo Cards */}
      <div className="mb-3.5 flex items-end justify-between gap-4">
        <div>
          <h2 className="m-0 text-[22px] font-medium tracking-[-0.02em] text-white drop-shadow-[0_2px_16px_rgba(4,18,66,0.3)]">
            {t.home.forYouTitle}
          </h2>
          <p className="mt-0.5 text-[13px] text-white/78">{t.home.forYouSub}</p>
        </div>
        <button
          type="button"
          onClick={() => onSelectTab('work')}
          className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-[13px] font-medium text-white/90 hover:text-white hover:underline"
        >
          <span>{t.home.seeAll}</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
        </button>
      </div>

      <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        {editorialCards.map((work) => (
          <button
            key={work.id}
            type="button"
            onClick={() => onOpenWork(work)}
            className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-[18px] border border-white/22 bg-[#0b2668] p-0 text-left shadow-[0_18px_40px_rgba(3,12,42,0.38)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:border-white/45"
          >
            <img
              src={work.image}
              alt={pick(work.title)}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.05]"
            />
            <div className="editorial-scrim absolute inset-0" />
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#08163a]/58 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            </span>
            <div className="absolute right-4 bottom-4 left-4 z-10">
              <div className="font-mono-tabular mb-1 text-[10px] uppercase tracking-[0.09em] text-white/86">
                {pick(work.categoryLabel)} · {work.year}
              </div>
              <div className="line-clamp-2 text-[17.5px] font-bold leading-[1.22] tracking-[-0.02em] text-white">
                {pick(work.title)}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Below-the-fold Secondary Glass Row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="glass-panel rounded-[18px] p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h3 className="m-0 text-[16px] font-semibold tracking-[-0.01em] text-white">
                {t.home.featuredCodeTitle}
              </h3>
              <p className="mt-0.5 text-[12.5px] text-white/68">
                {t.home.featuredCodeSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('code')}
              className="cursor-pointer whitespace-nowrap text-[12px] font-medium text-[#8ec8ff] hover:text-white"
            >
              {t.home.seeAll} →
            </button>
          </div>
          <div className="flex flex-col gap-1.5">
            {SOFTWARE_PROJECTS.slice(0, 4).map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-[11px] border border-transparent bg-white/[0.045] px-3 py-2.5 text-[13.5px] text-white transition-colors hover:border-white/15 hover:bg-white/10"
              >
                <Code2 className="h-4 w-4 shrink-0 text-[#68b5ff]" strokeWidth={1.6} />
                <span className="min-w-0 flex-1 truncate font-medium">{p.name}</span>
                <span className="font-mono-tabular shrink-0 text-[10.5px] text-white/62">
                  {p.stack.slice(0, 2).join(' · ')}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-[18px] p-5 sm:p-6">
          <div>
            <div className="flex items-center gap-3.5">
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name}
                className="h-14 w-14 rounded-2xl border border-white/25 object-cover"
              />
              <div className="min-w-0">
                <h3 className="m-0 text-[16.5px] font-semibold text-white">
                  {PROFILE.name}
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#f5c38b]">
                  {t.home.profileSub}
                </p>
              </div>
            </div>
            <p className="mt-4 text-[13.5px] leading-[1.6] text-white/82">
              {t.home.profileBio}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectTab('about')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/28 bg-gradient-to-br from-[#428eff]/90 to-[#185ad6]/95 py-2 pr-2 pl-4 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(8,38,128,0.35)] transition-transform duration-200 active:scale-[0.98]"
            >
              <span>{t.home.profileCta}</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/18 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
            </button>

            <button
              type="button"
              onClick={onCopyEmail}
              className="cursor-pointer rounded-full border border-white/18 bg-white/8 px-4 py-2 text-[12.5px] font-medium text-white/92 transition-colors hover:border-white/32 hover:bg-white/15"
            >
              {PROFILE.email}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
