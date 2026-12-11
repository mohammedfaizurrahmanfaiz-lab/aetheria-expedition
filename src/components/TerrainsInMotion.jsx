import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { TERRAIN_SCENES } from '../data/terrains';

const AMBIENT_MIST_VIDEO = 'https://assets.mixkit.co/videos/4038/4038-720.mp4';
const CINEMA_EASE = [0.16, 1, 0.3, 1];

export default function TerrainsInMotion() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveringList, setIsHoveringList] = useState(false);

  const activeScene = TERRAIN_SCENES[activeIndex] || TERRAIN_SCENES[0];

  // Preload all 4 terrain scene backgrounds & preview plates
  useEffect(() => {
    TERRAIN_SCENES.forEach((scene) => {
      const bg = new Image();
      bg.src = scene.image;
      const preview = new Image();
      preview.src = scene.previewImage;
    });
  }, []);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 210, damping: 26, mass: 0.65 };
  const previewX = useSpring(pointerX, springConfig);
  const previewY = useSpring(pointerY, springConfig);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="terrains"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#070809] text-[#FAF8F5] border-t border-white/10"
    >
      {/* 1. Smooth Full-Bleed Background Crossfade + Secondary Atmospheric Looping Video */}
      <div className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: CINEMA_EASE }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={activeScene.image}
              alt={`${activeScene.title} — ${activeScene.subtitle}`}
              className="h-full w-full object-cover object-center brightness-[0.88] contrast-[1.06] select-none"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {/* Secondary Ambient Video Texture (Swirling Polar Light / Mist blended seamlessly) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center mix-blend-screen opacity-40 pointer-events-none select-none"
        >
          <source src={AMBIENT_MIST_VIDEO} type="video/mp4" />
        </video>

        {/* Directional Legibility Scrims (High-contrast text without dulling photography) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070809]/85 via-[#070809]/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070809]/85 via-transparent to-[#070809]/55"
        />
      </div>

      {/* 2. Floating Magnetic Secondary Close-Up Preview Card (Desktop Only) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: previewX,
          y: previewY,
          translateX: '24px',
          translateY: '-52%',
        }}
        animate={{
          opacity: isHoveringList ? 1 : 0,
          scale: isHoveringList ? 1 : 0.88,
          rotate: isHoveringList ? 3.5 : 0,
        }}
        transition={{ duration: 0.35, ease: CINEMA_EASE }}
        className="pointer-events-none hidden lg:block absolute top-0 left-0 z-20 w-[250px] xl:w-[290px] h-[330px] xl:h-[380px] overflow-hidden rounded-[22px] border border-white/20 bg-[#121417] shadow-[0_32px_80px_rgba(0,0,0,0.85)] will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={activeScene.previewImage}
            src={activeScene.previewImage}
            alt=""
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: CINEMA_EASE }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-[#070809]/90 via-transparent to-transparent" />

        {/* Charcoal Glass Caption Tag */}
        <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-[#121417]/80 px-3 py-2.5 backdrop-blur-xl">
          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#FF5A1F]">
            {activeScene.plateLabel}
          </div>
          <div className="mt-0.5 font-mono text-[9.5px] tracking-[0.14em] text-[#FAF8F5]/85">
            {activeScene.coordinates} · {activeScene.elevation}
          </div>
        </div>
      </motion.div>

      {/* 3. Foreground Minimalist Exhibition Layout */}
      <div className="relative z-30 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 sm:px-10 pt-24 sm:pt-28 pb-10 sm:pb-12">
        {/* Top Corner HUD: Section Eyebrow & Charcoal Glass GPS Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#FF5A1F]">
            <span className="h-px w-6 bg-[#FF5A1F]" />
            <span>02 // TERRAINS IN MOTION</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene.id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.3, ease: CINEMA_EASE }}
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#121417]/75 px-3.5 py-1.5 backdrop-blur-xl font-mono text-[10px] uppercase tracking-[0.18em] text-[#FAF8F5]/90"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              <span>
                {activeScene.coordinates} // {activeScene.elevation}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center/Left Giant Stacked Interactive Scene Titles */}
        <div
          onMouseEnter={() => setIsHoveringList(true)}
          onMouseLeave={() => setIsHoveringList(false)}
          className="my-auto flex flex-col justify-center max-w-5xl"
        >
          {TERRAIN_SCENES.map((scene, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={scene.id} className="group relative">
                <button
                  type="button"
                  data-cursor="VIEW"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className="flex w-full flex-col py-3 sm:py-4 text-left focus:outline-none"
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 gap-y-1">
                    <span
                      className={`font-mono text-[11px] sm:text-[13px] tracking-[0.2em] transition-colors duration-300 ${
                        isActive ? 'text-[#FF5A1F]' : 'text-[#9CA3AF]/55'
                      }`}
                    >
                      {scene.index} /
                    </span>

                    <span
                      className={`font-editorial text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-light uppercase leading-[0.95] tracking-[-0.02em] transition-all duration-500 ${
                        isActive
                          ? 'text-[#FAF8F5] translate-x-1 sm:translate-x-3'
                          : 'text-[#FAF8F5]/40 group-hover:text-[#FAF8F5]/85'
                      }`}
                    >
                      {scene.title}
                    </span>
                  </div>

                  {/* Single Concise 6-10 Word Micro-Caption */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      height: isActive ? 'auto' : 0,
                    }}
                    transition={{ duration: 0.35, ease: CINEMA_EASE }}
                    className="overflow-hidden pl-0 sm:pl-14"
                  >
                    <p className="pt-2 text-[13.5px] sm:text-[15px] text-[#FAF8F5]/85 tracking-[0.01em]">
                      {scene.subtitle}
                    </p>
                  </motion.div>

                  {/* Hairline Divider Expanding with Warm-to-Cool Tension */}
                  <div className="relative mt-3 sm:mt-4 h-px w-full overflow-hidden bg-white/15">
                    <motion.span
                      initial={false}
                      animate={{
                        scaleX: isActive ? 1 : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{ duration: 0.55, ease: CINEMA_EASE }}
                      className="absolute inset-0 origin-left bg-gradient-to-r from-[#FF5A1F] via-[#FAF8F5]/85 to-[#38BDF8]/70"
                    />
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Minimalist Caption */}
        <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]">
          <span>SCENE {activeScene.index} / 04</span>
          <span className="hidden sm:inline text-[#FAF8F5]/75">
            ATMOSPHERIC EXHIBITION
          </span>
        </div>
      </div>
    </section>
  );
}
