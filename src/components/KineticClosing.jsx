import { useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Magnetic from './Magnetic';

function wrapValue(min, max, v) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function VelocityMarqueeRow({ baseVelocity = -3, children }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.6], {
    clamp: false,
  });

  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy +=
      directionFactor.current *
      moveBy *
      Math.min(4, Math.abs(velocityFactor.get()));
    baseX.set(wrapValue(-50, 0, baseX.get() + moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="flex w-full overflow-hidden whitespace-nowrap select-none">
      <motion.div
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        <div className="flex items-center">{children}</div>
        <div className="flex items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export default function KineticClosing({ onBackToTop, onStepIntoUnknown }) {
  const heroFooterRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springX = useSpring(cursorX, { stiffness: 180, damping: 24, mass: 0.6 });
  const springY = useSpring(cursorY, { stiffness: 180, damping: 24, mass: 0.6 });

  const radialGlow = useMotionTemplate`radial-gradient(520px circle at ${glowX}% ${glowY}%, rgba(255, 90, 31, 0.28), rgba(56, 189, 248, 0.12) 45%, transparent 74%)`;

  const handleMouseMove = (e) => {
    if (!heroFooterRef.current) return;
    const rect = heroFooterRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    glowX.set((relX / rect.width) * 100);
    glowY.set((relY / rect.height) * 100);

    const offsetX = (relX / rect.width - 0.5) * 28;
    const offsetY = (relY / rect.height - 0.5) * 18;
    cursorX.set(offsetX);
    cursorY.set(offsetY);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    cursorX.set(0);
    cursorY.set(0);
  };

  return (
    <>
      {/* 1. Dual-Direction Velocity Marquee */}
      <section
        aria-label="Kinetic Typography Ribbon"
        className="relative overflow-hidden border-t border-b border-white/15 bg-[#070809] py-12 sm:py-16 space-y-4 sm:space-y-6"
      >
        <VelocityMarqueeRow baseVelocity={-2.6}>
          <span className="font-editorial text-[clamp(2.8rem,6.4vw,6rem)] font-light uppercase tracking-[-0.02em] text-[#FAF8F5] px-6">
            THE WILD CALLS
          </span>
          <span className="font-mono text-sm text-[#FF5A1F] px-2">—</span>
          <span className="font-editorial italic text-[clamp(2.8rem,6.4vw,6rem)] font-light uppercase tracking-[-0.02em] text-stroke-alabaster px-6">
            BEYOND THE HORIZON
          </span>
          <span className="font-mono text-sm text-[#38BDF8] px-2">—</span>
          <span className="font-editorial text-[clamp(2.8rem,6.4vw,6rem)] font-light uppercase tracking-[-0.02em] text-[#FAF8F5] px-6">
            UNTAMED EARTH
          </span>
          <span className="font-mono text-sm text-[#FF5A1F] px-2">—</span>
        </VelocityMarqueeRow>

        <VelocityMarqueeRow baseVelocity={2.6}>
          <span className="font-editorial italic text-[clamp(2.8rem,6.4vw,6rem)] font-light uppercase tracking-[-0.02em] text-stroke-alabaster px-6">
            SOLITUDE IN STONE
          </span>
          <span className="font-mono text-sm text-[#38BDF8] px-2">—</span>
          <span className="font-editorial text-[clamp(2.8rem,6.4vw,6rem)] font-light uppercase tracking-[-0.02em] text-[#FAF8F5]/90 px-6">
            BEYOND THE HORIZON
          </span>
          <span className="font-mono text-sm text-[#FF5A1F] px-2">—</span>
          <span className="font-editorial italic text-[clamp(2.8rem,6.4vw,6rem)] font-light uppercase tracking-[-0.02em] text-stroke-alabaster px-6">
            SILENCE OF THE SUMMIT
          </span>
          <span className="font-mono text-sm text-[#38BDF8] px-2">—</span>
        </VelocityMarqueeRow>
      </section>

      {/* 2. Monumental Minimalist Footer */}
      <footer className="relative overflow-hidden bg-[#070809] text-[#FAF8F5] border-t border-white/15">
        <div
          ref={heroFooterRef}
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative flex min-h-[58vh] sm:min-h-[66vh] w-full flex-col items-center justify-center px-5 sm:px-10 py-24 text-center"
        >
          {/* Warm Amber + Subtle Glacial Cyan Atmospheric Glow */}
          <motion.div
            aria-hidden="true"
            style={{ background: radialGlow }}
            animate={{ opacity: hovered ? 1 : 0.22 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none absolute inset-0"
          />

          <motion.div
            style={{ x: springX, y: springY }}
            className="relative z-10 flex flex-col items-center will-change-transform"
          >
            <span className="mb-6 inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF5A1F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
              <span>AETHERIA // FINAL CHAPTER</span>
            </span>

            <button
              type="button"
              data-cursor="EXPLORE"
              onClick={onStepIntoUnknown}
              className="group focus:outline-none"
            >
              <h2 className="font-editorial text-[clamp(3rem,8.8vw,8rem)] font-light uppercase leading-[0.9] tracking-[-0.03em] text-[#FAF8F5] transition-colors duration-500 group-hover:text-white">
                STEP INTO THE{' '}
                <span className="block italic font-normal bg-gradient-to-r from-[#FAF8F5] via-[#FF5A1F] to-[#38BDF8]/85 bg-clip-text text-transparent">
                  UNKNOWN
                </span>
              </h2>
            </button>
          </motion.div>
        </div>

        {/* Minimal Bottom Credits Bar */}
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 px-5 sm:px-10 py-7">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
            DESIGNX EDITION // MMXXVI
          </div>

          <Magnetic strength={0.28}>
            <button
              type="button"
              data-cursor="EXPLORE"
              onClick={onBackToTop}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#121417]/80 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FAF8F5] backdrop-blur-xl transition-all duration-300 hover:border-[#FF5A1F]/65 hover:bg-[#FF5A1F]/15"
            >
              <span>Back to Summit</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#FF5A1F] transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>
      </footer>
    </>
  );
}
