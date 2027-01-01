import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Pause, Play } from '@phosphor-icons/react';
import { useLanguage } from '../context/LanguageContext';

const HAND_SPRITES = [
  '/images/hands/hand-0.webp',
  '/images/hands/hand-1.webp',
  '/images/hands/hand-2.webp',
  '/images/hands/hand-3.webp',
] as const;

// Authentic cel-animation timeline: hold grip -> anticipation -> tall V-bloom -> full splay -> snap back
const CEL_SEQUENCE = [0, 0, 0, 1, 2, 2, 3, 3, 2, 1, 0, 0] as const;

export function KineticHero() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  // Motion values outside React render cycle (Section 3.B compliance)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 22 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll parts the hands gently outward like theater curtains
  const leftScrollX = useTransform(scrollYProgress, [0, 0.8], [0, -110]);
  const rightScrollX = useTransform(scrollYProgress, [0, 0.8], [0, 110]);
  const leftParallaxX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const rightParallaxX = useTransform(smoothX, [-1, 1], [14, -14]);
  const handParallaxY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const titleParallaxX = useTransform(smoothX, [-1, 1], [7, -7]);
  const titleParallaxY = useTransform(smoothY, [-1, 1], [4, -4]);

  // Stepped cel-animation ticker (~6.5 fps authentic 4-pose editorial stop-motion feel)
  useEffect(() => {
    if (reduce || !playing) return;
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % CEL_SEQUENCE.length);
    }, 175);
    return () => window.clearInterval(id);
  }, [reduce, playing]);

  const poseIndex = CEL_SEQUENCE[step];
  const isEnergetic = poseIndex >= 2;
  const jitterX = [0.6, -0.7, 0.5, -0.4][step % 4];
  const jitterY = [-0.4, 0.6, -0.5, 0.4][step % 4];

  const handleBurst = () => {
    setStep(4);
    if (!playing) setPlaying(true);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={(e) => {
        if (reduce) return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointerX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
        pointerY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-[68px]"
    >
      {/* Centered Kinetic Composition */}
      <div className="relative mx-auto flex w-full max-w-[1220px] flex-col items-center justify-center py-[34px]">
        {/* Top Hand-Penned Script + Subtle Flanking Ink Rings */}
        <motion.div
          style={{ x: titleParallaxX, y: titleParallaxY }}
          className="relative z-20 mb-[-0.35em] flex items-center justify-center gap-4 sm:gap-7"
        >
          <span
            aria-hidden="true"
            className="hidden h-2.5 w-2.5 rounded-full border border-[var(--text-3)] opacity-75 transition-transform duration-150 sm:inline-block"
            style={{
              transform: `translate3d(0, ${isEnergetic ? -4 : 0}px, 0) scale(${isEnergetic ? 1.15 : 0.92})`,
            }}
          />
          <p
            className="font-script m-0 -rotate-2 text-[clamp(1.65rem,3.6vw,3.1rem)] leading-[1.15] tracking-[0.02em] text-[var(--text)] select-none"
            style={{
              transform: reduce
                ? undefined
                : `rotate(-2deg) translate3d(${jitterX}px, ${jitterY}px, 0)`,
            }}
          >
            {t.hero.topScript}
          </p>
          <span
            aria-hidden="true"
            className="hidden h-2.5 w-2.5 rounded-full border border-[var(--text-3)] opacity-75 transition-transform duration-150 sm:inline-block"
            style={{
              transform: `translate3d(0, ${isEnergetic ? -4 : 0}px, 0) scale(${isEnergetic ? 1.15 : 0.92})`,
            }}
          />
        </motion.div>

        {/* Stage Row: Real Illustrated Left Hand + Bold "Portfolio" + Mirrored Right Hand */}
        <div
          onClick={handleBurst}
          role="presentation"
          className="relative flex w-full cursor-pointer items-center justify-center select-none"
        >
          {/* Left Illustrated Hand (Nano Banana cel sprites, layered smoothly with scroll & spring physics) */}
          <motion.div
            style={{ x: leftScrollX }}
            className="pointer-events-none relative z-20 -mr-[clamp(2.8rem,8.8vw,8.6rem)] w-[clamp(126px,31vw,420px)] shrink-0 translate-y-[9%]"
          >
            <motion.div
              style={{
                x: leftParallaxX,
                y: handParallaxY,
                WebkitMaskImage:
                  'linear-gradient(40deg, transparent 12%, black 34%)',
                maskImage:
                  'linear-gradient(40deg, transparent 12%, black 34%)',
              }}
              className="relative aspect-square w-full"
            >
              {HAND_SPRITES.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="sync"
                  style={{ opacity: poseIndex === idx ? 1 : 0 }}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Center Giant Display Word ("Portfolio") with Hero-Only Chromatic Cyan Edge Accents on P and io */}
          <motion.h1
            style={{ x: titleParallaxX, y: titleParallaxY }}
            className="relative z-10 m-0 flex items-baseline text-[clamp(3.2rem,11.2vw,9.4rem)] font-bold leading-[0.94] tracking-[-0.048em]"
          >
            {/* Left "P" with subtle chromatic cyan kinetic sketch echo */}
            <span className="relative inline-block">
              <span className="text-[var(--hero-ivory)]">P</span>
              <span
                aria-hidden="true"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '2px var(--hero-cyan)',
                  transform: reduce
                    ? 'translate3d(-1px, -1px, 0)'
                    : `translate3d(${jitterX * 1.8}px, ${jitterY * 1.6}px, 0)`,
                  opacity: isEnergetic ? 0.92 : 0.72,
                }}
                className="pointer-events-none absolute inset-0 z-30 select-none"
              >
                P
              </span>
            </span>

            {/* Middle "ortfol" ivory-to-white tonal gradient */}
            <span className="hero-portfolio-word inline-block">ortfol</span>

            {/* Right "io" with matching chromatic cyan kinetic sketch echo */}
            <span className="relative inline-block">
              <span className="text-[var(--text)]">io</span>
              <span
                aria-hidden="true"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '2px var(--hero-cyan)',
                  transform: reduce
                    ? 'translate3d(1px, -1px, 0)'
                    : `translate3d(${-jitterX * 1.8}px, ${-jitterY * 1.6}px, 0)`,
                  opacity: isEnergetic ? 0.92 : 0.72,
                }}
                className="pointer-events-none absolute inset-0 z-30 select-none"
              >
                io
              </span>
            </span>
          </motion.h1>

          {/* Right Illustrated Hand (Exact horizontal mirror of Left Hand) */}
          <motion.div
            style={{ x: rightScrollX }}
            className="pointer-events-none relative z-20 -ml-[clamp(2.8rem,8.8vw,8.6rem)] w-[clamp(126px,31vw,420px)] shrink-0 translate-y-[9%]"
          >
            <motion.div
              style={{
                x: rightParallaxX,
                y: handParallaxY,
                WebkitMaskImage:
                  'linear-gradient(40deg, transparent 12%, black 34%)',
                maskImage:
                  'linear-gradient(40deg, transparent 12%, black 34%)',
              }}
              className="relative aspect-square w-full -scale-x-100"
            >
              {HAND_SPRITES.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="sync"
                  style={{ opacity: poseIndex === idx ? 1 : 0 }}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Hand-Penned Signature ("of Burak Yurday") */}
        <motion.div
          style={{ x: titleParallaxX, y: titleParallaxY }}
          className="relative z-20 -mt-[clamp(0.5rem,2vw,1.6rem)] flex flex-col items-center text-center select-none"
        >
          <span className="font-script text-[clamp(1.1rem,1.8vw,1.5rem)] text-[var(--text-2)]">
            {t.hero.connector}
          </span>
          <span
            className="font-script mt-0.5 text-[clamp(1.9rem,3.8vw,3.3rem)] leading-[1.12] text-[var(--text)]"
            style={{
              transform: reduce
                ? undefined
                : `rotate(-1deg) translate3d(${-jitterX * 0.7}px, ${jitterY * 0.7}px, 0)`,
            }}
          >
            {t.hero.signature}
          </span>
        </motion.div>
      </div>

      {/* Quiet bottom-right accessibility playback control */}
      {!reduce ? (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? t.hero.pauseLabel : t.hero.playLabel}
          title={playing ? t.hero.pauseLabel : t.hero.playLabel}
          className="absolute right-5 bottom-5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--bg-elev)]/70 text-[var(--text-2)] transition-colors duration-200 hover:border-[var(--rule-strong)] hover:text-[var(--text)] sm:right-8 sm:bottom-8"
        >
          {playing ? (
            <Pause size={15} weight="light" />
          ) : (
            <Play size={15} weight="light" />
          )}
        </button>
      ) : null}
    </section>
  );
}
