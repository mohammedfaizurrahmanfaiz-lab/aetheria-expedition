import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from './Magnetic';

const HERO_VIDEO = 'https://assets.mixkit.co/videos/4132/4132-720.mp4';
const HERO_POSTER =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2560&q=90';

const CINEMA_EASE = [0.16, 1, 0.3, 1];

export default function Hero({ onScrollDescend, audioActive, revealed = true }) {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fgY = useTransform(scrollYProgress, [0, 1], ['0px', '-84px']);
  const fgOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.08]);
  const hudOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#070809]"
    >
      {/* 1. Full-Bleed Ambient Looping Mountain Video with Instant Poster Fallback & Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute -inset-4 will-change-transform"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={HERO_POSTER}
          aria-hidden="true"
          className="h-full w-full object-cover object-center brightness-[0.86] contrast-[1.08] select-none"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      </motion.div>

      {/* Directional Legibility Scrims (Preserves vivid mountain contrast while keeping text 100% sharp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070809]/85 via-[#070809]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#070809]/80 via-[#070809]/28 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(7,8,9,0.12) 0%, rgba(7,8,9,0.72) 100%)',
        }}
      />

      {/* Warm Amber + Subtle Glacial Cyan Atmospheric Glow Tension */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          audioActive ? 'opacity-100' : 'opacity-35'
        }`}
        style={{
          background:
            'radial-gradient(circle at 38% 42%, rgba(255,90,31,0.16) 0%, transparent 55%), radial-gradient(circle at 68% 36%, rgba(56,189,248,0.10) 0%, transparent 52%)',
        }}
      />

      {/* Subtle architectural perimeter hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 rounded-2xl border border-white/[0.055] z-10"
      />

      {/* 2. Top-Left Charcoal Glass Coordinates Pill */}
      <motion.div
        style={{ opacity: hudOpacity }}
        initial={{ opacity: 0, x: -16 }}
        animate={revealed ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
        transition={{ duration: 0.9, delay: 0.35, ease: CINEMA_EASE }}
        className="pointer-events-none absolute top-20 sm:top-28 left-5 sm:left-10 z-30"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#121417]/75 px-3.5 py-1.5 backdrop-blur-xl">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
          </span>
          <span className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.16em] text-[#FAF8F5]/90 uppercase">
            45.9237° N, 6.8694° E // 4,808M
          </span>
        </div>
      </motion.div>

      {/* Left & Right Architectural Reticle Scales */}
      <motion.div
        style={{ opacity: hudOpacity }}
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.1, delay: 0.55 }}
        aria-hidden="true"
        className="hidden xl:flex flex-col items-start gap-3 absolute left-10 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
      >
        <span className="font-mono text-[9px] tracking-[0.22em] text-[#9CA3AF]/65">
          BRG 042°
        </span>
        <div className="flex flex-col gap-2">
          {[...Array(7)].map((_, i) => (
            <span
              key={i}
              className={`block h-px ${
                i === 3 ? 'w-5 bg-[#FF5A1F]' : 'w-2.5 bg-white/20'
              }`}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: hudOpacity }}
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.1, delay: 0.55 }}
        aria-hidden="true"
        className="hidden xl:flex flex-col items-end gap-2.5 absolute right-10 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
      >
        <span className="font-mono text-[9px] tracking-[0.2em] text-[#9CA3AF]/65">
          5,000M
        </span>
        <div className="flex flex-col items-end gap-2">
          {[...Array(7)].map((_, i) => (
            <span
              key={i}
              className={`block h-px ${
                i === 1 ? 'w-5 bg-[#38BDF8]/80' : 'w-2.5 bg-white/20'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* 3. Centerpiece Editorial Typography (Strictly Concise) */}
      <motion.div
        style={{ y: fgY, opacity: fgOpacity }}
        className="pointer-events-none relative z-20 flex h-full w-full flex-col items-center justify-center px-5 sm:px-10 pb-16 pt-16 text-center"
      >
        <div className="overflow-hidden mb-5 sm:mb-7">
          <motion.div
            initial={{ y: '115%', opacity: 0 }}
            animate={
              revealed ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }
            }
            transition={{ duration: 0.85, delay: 0.08, ease: CINEMA_EASE }}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#121417]/70 px-4 py-1.5 backdrop-blur-xl"
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-[#FF5A1F]" />
            <span className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.24em] text-[#FAF8F5]/90">
              AETHERIA // VOL. IV
            </span>
          </motion.div>
        </div>

        <h1 className="font-editorial select-none text-[#FAF8F5] uppercase">
          <span className="block overflow-hidden py-0.5">
            <motion.span
              initial={{ y: '112%' }}
              animate={revealed ? { y: '0%' } : { y: '112%' }}
              transition={{ duration: 1.0, delay: 0.16, ease: CINEMA_EASE }}
              className="block text-[clamp(3.2rem,9.6vw,8.5rem)] font-light leading-[0.88] tracking-[-0.03em]"
            >
              BEYOND
            </motion.span>
          </span>

          <span className="block overflow-hidden py-0.5">
            <motion.span
              initial={{ y: '112%' }}
              animate={revealed ? { y: '0%' } : { y: '112%' }}
              transition={{ duration: 1.0, delay: 0.26, ease: CINEMA_EASE }}
              className="block text-[clamp(3.2rem,9.6vw,8.5rem)] font-normal leading-[0.9] tracking-[-0.025em]"
            >
              THE{' '}
              <span className="italic font-light text-[#FAF8F5]/95">
                KNOWN
              </span>
            </motion.span>
          </span>

          <span className="block overflow-hidden py-1">
            <motion.span
              initial={{ y: '112%' }}
              animate={revealed ? { y: '0%' } : { y: '112%' }}
              transition={{ duration: 1.05, delay: 0.36, ease: CINEMA_EASE }}
              className="block text-[clamp(3.2rem,9.6vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.02em] bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5] to-[#FAF8F5]/75 bg-clip-text text-transparent"
            >
              HORIZON
            </motion.span>
          </span>
        </h1>

        {/* Single 7-Word Poetic Micro-Caption */}
        <div className="overflow-hidden mt-6 sm:mt-8 max-w-lg">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            animate={
              revealed ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }
            }
            transition={{ duration: 0.9, delay: 0.48, ease: CINEMA_EASE }}
            className="text-[14px] sm:text-[15.5px] leading-relaxed text-[#FAF8F5]/80 font-light tracking-[0.02em]"
          >
            Where high granite meets untamed polar light.
          </motion.p>
        </div>
      </motion.div>

      {/* 4. Minimalist Footer Anchor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 sm:bottom-9 z-40 px-5 sm:px-10">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.9, delay: 0.55, ease: CINEMA_EASE }}
            className="flex flex-col gap-1 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]"
          >
            <span className="text-[#FAF8F5]/90">CINEMA EXHIBITION</span>
            <span>MONT BLANC MASSIF</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, delay: 0.65, ease: CINEMA_EASE }}
            className="pointer-events-auto shrink-0"
          >
            <Magnetic strength={0.35}>
              <button
                type="button"
                data-cursor="EXPLORE"
                onClick={onScrollDescend}
                className="group flex items-center gap-3.5 py-2 pl-3 pr-1 text-right focus:outline-none"
                aria-label="Scroll to descend"
              >
                <div className="flex flex-col items-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5]/85 transition-colors duration-300 group-hover:text-[#FAF8F5] whitespace-nowrap">
                    Scroll to Descend
                  </span>
                  <span className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-[#9CA3AF] whitespace-nowrap">
                    ALT 4,808M ↓
                  </span>
                </div>

                <div className="relative h-11 w-[1px] overflow-hidden bg-white/20">
                  <motion.span
                    animate={{ y: ['-100%', '220%'] }}
                    transition={{
                      duration: 1.9,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#FF5A1F] to-[#38BDF8]"
                  />
                </div>
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
