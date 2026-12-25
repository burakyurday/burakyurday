import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { DESIGN_WORKS, type DesignWork } from '../data/portfolio';
import { useLanguage } from '../context/LanguageContext';

const CARD_HALOS: Record<DesignWork['category'], string> = {
  brand: '#3d82ff',
  editorial: '#f5b971',
  packaging: '#68d3a8',
};

export interface OrbitHeroProps {
  onOpenWork: (work: DesignWork) => void;
}

export function OrbitHero({ onOpenWork }: OrbitHeroProps) {
  const { t, pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const angleRef = useRef(0.35);
  const velocityRef = useRef(0.0022);
  const pausedRef = useRef(false);
  const dragRef = useRef<{ active: boolean; lastX: number; moved: number }>({
    active: false,
    lastX: 0,
    moved: 0,
  });
  const visibleRef = useRef(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let rafId = 0;
    const total = DESIGN_WORKS.length;

    const tick = () => {
      const rect = el.getBoundingClientRect();
      const isDesktop = rect.width >= 768;

      if (visibleRef.current && isDesktop) {
        if (!pausedRef.current && !dragRef.current.active && !reduceMotion) {
          angleRef.current += velocityRef.current;
          // gently ease velocity back to cruise speed
          velocityRef.current += (0.0022 - velocityRef.current) * 0.04;
        }

        const rx = Math.min(rect.width * 0.37, 460);
        const ry = Math.min(rect.height * 0.28, 225);

        let frontMost = 0;
        let maxDepth = -Infinity;

        for (let i = 0; i < total; i++) {
          const btn = cardRefs.current[i];
          if (!btn) continue;

          const theta = angleRef.current + (i / total) * Math.PI * 2;
          const x = Math.cos(theta) * rx;
          const y = Math.sin(theta) * ry;
          // depth ranges roughly -1 (back) to +1 (front)
          const depth = (Math.sin(theta) + Math.cos(theta * 0.5) * 0.25) / 1.25;
          const scale = 0.68 + ((depth + 1) / 2) * 0.42;
          const opacity = 0.42 + ((depth + 1) / 2) * 0.58;
          const tiltY = Math.cos(theta) * -14;
          const tiltX = Math.sin(theta) * 8;
          const isHovered = hoveredIdx === i;

          if (depth > maxDepth) {
            maxDepth = depth;
            frontMost = i;
          }

          btn.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) perspective(900px) rotateY(${tiltY.toFixed(1)}deg) rotateX(${tiltX.toFixed(1)}deg) scale(${(isHovered ? 1.16 : scale).toFixed(3)})`;
          btn.style.zIndex = String(isHovered ? 40 : Math.round(10 + (depth + 1) * 12));
          btn.style.opacity = String(isHovered ? 1 : opacity.toFixed(2));
        }

        if (hoveredIdx === null && !pausedRef.current) {
          setActiveIdx((prev) => (prev === frontMost ? prev : frontMost));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [hoveredIdx]);

  const featured = DESIGN_WORKS[hoveredIdx ?? activeIdx] ?? DESIGN_WORKS[0];
  const featuredNum = String((hoveredIdx ?? activeIdx) + 1).padStart(2, '0');
  const totalNum = String(DESIGN_WORKS.length).padStart(2, '0');

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('button, a')) return;
        dragRef.current = { active: true, lastX: e.clientX, moved: 0 };
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.lastX;
        dragRef.current.lastX = e.clientX;
        dragRef.current.moved += Math.abs(dx);
        angleRef.current += dx * 0.0045;
        velocityRef.current = Math.max(-0.02, Math.min(0.02, dx * 0.0012));
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerLeave={() => {
        dragRef.current.active = false;
      }}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden select-none"
    >
      {/* Subtle architectural perspective grid */}
      <div className="orbit-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Radiant central light core (Heyday homage) */}
      <div
        className="orbit-light-core pointer-events-none absolute top-[46%] left-1/2 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px]"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[46%] left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_48px_18px_rgba(255,255,255,0.8),0_0_120px_50px_rgba(47,123,255,0.5)]"
      />

      {/* Desktop 3D Orbiting Artwork Cards */}
      <div className="relative z-10 hidden h-full min-h-[100dvh] w-full flex-1 md:block">
        {DESIGN_WORKS.map((work, i) => {
          const halo = CARD_HALOS[work.category];
          const isHot = (hoveredIdx ?? activeIdx) === i;
          return (
            <button
              key={work.id}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              type="button"
              onMouseEnter={() => {
                pausedRef.current = true;
                setHoveredIdx(i);
                setActiveIdx(i);
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
                setHoveredIdx(null);
              }}
              onFocus={() => {
                pausedRef.current = true;
                setHoveredIdx(i);
                setActiveIdx(i);
              }}
              onBlur={() => {
                pausedRef.current = false;
                setHoveredIdx(null);
              }}
              onClick={() => onOpenWork(work)}
              style={{
                borderColor: isHot ? halo : `${halo}66`,
                boxShadow: isHot
                  ? `0 22px 60px rgba(0,0,0,0.52), 0 0 0 2px ${halo}`
                  : `0 16px 40px rgba(0,0,0,0.38)`,
              }}
              className="group absolute top-[46%] left-1/2 w-[clamp(185px,18vw,258px)] cursor-pointer overflow-hidden rounded-[16px] border-2 bg-[var(--bg-elev)] p-0 text-left transition-[box-shadow,border-color] duration-200 will-change-transform"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={work.image}
                  alt={pick(work.title)}
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#050811] opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile Swipeable Showcase */}
      <div className="relative z-10 mt-28 flex flex-1 flex-col justify-center md:hidden">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">
          {DESIGN_WORKS.map((work, i) => {
            const halo = CARD_HALOS[work.category];
            return (
              <button
                key={work.id}
                type="button"
                onClick={() => {
                  setActiveIdx(i);
                  onOpenWork(work);
                }}
                style={{ borderColor: `${halo}88` }}
                className="w-[78vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-[18px] border-2 bg-[var(--bg-elev)] p-0 text-left shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={work.image}
                    alt={pick(work.title)}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <div className="font-mono-tabular text-[10px] uppercase tracking-[0.09em] text-[var(--text-3)]">
                    {pick(work.categoryLabel)} · {work.year}
                  </div>
                  <div className="mt-1 truncate text-[15px] font-semibold text-[var(--text)]">
                    {pick(work.title)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Dynamic Case Readout (Heyday signature lower-left anchor) */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-[1440px] px-5 pb-7 sm:px-8 sm:pb-9 md:absolute md:right-0 md:bottom-0 md:left-0">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div className="pointer-events-auto max-w-[660px]">
            <div className="font-mono-tabular mb-2 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.12em] text-[var(--text-3)]">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: CARD_HALOS[featured.category] }}
              />
              <span>
                {featuredNum} / {totalNum}
              </span>
              <span>·</span>
              <span>
                {pick(featured.categoryLabel)} · {featured.year}
              </span>
            </div>

            <h1 className="m-0 text-[clamp(1.75rem,4.4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.036em] text-[var(--text)]">
              {pick(featured.title)}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenWork(featured)}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--cta-bg)] py-2 pr-2 pl-4 text-[13px] font-semibold text-[var(--cta-ink)] transition-transform duration-200 active:scale-[0.98]"
              >
                <span>{t.orbit.openCase}</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--cobalt)] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              </button>

              <a
                href="#work"
                className="pill-surface inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-medium text-[var(--text)] transition-colors hover:border-[var(--cobalt)]"
              >
                <span>{t.orbit.exploreIndex}</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.7} />
              </a>
            </div>
          </div>

          <div className="font-mono-tabular pointer-events-none hidden text-right text-[11px] tracking-[0.04em] text-[var(--text-3)] lg:block">
            {t.orbit.hintDesktop}
          </div>
          <div className="font-mono-tabular text-[11px] text-[var(--text-3)] md:hidden">
            {t.orbit.hintMobile}
          </div>
        </div>
      </div>
    </section>
  );
}
