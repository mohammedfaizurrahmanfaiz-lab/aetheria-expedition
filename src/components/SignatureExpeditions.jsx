import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { SIGNATURE_EXPEDITIONS } from '../data/expeditions';
import ExpeditionCard from './ExpeditionCard';

const CINEMA_EASE = [0.16, 1, 0.3, 1];

export default function SignatureExpeditions({ onSelectExpedition }) {
  const scrollContainerRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const mobileCarouselRef = useRef(null);

  const [maxScrollX, setMaxScrollX] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const expeditions = SIGNATURE_EXPEDITIONS;

  useEffect(() => {
    const updateBounds = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow =
        trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxScrollX(Math.max(0, overflow));
    };

    updateBounds();

    const observer = new ResizeObserver(updateBounds);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener('resize', updateBounds);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateBounds);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -maxScrollX]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['4%', '-12%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const total = expeditions.length;
    const normalized = Math.min(1, Math.max(0, (latest - 0.05) / 0.9));
    const idx = Math.min(total - 1, Math.round(normalized * (total - 1)));
    setActiveIndex(idx);
  });

  const handleMobileScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el || expeditions.length <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const idx = Math.min(
      expeditions.length - 1,
      Math.max(0, Math.round(ratio * (expeditions.length - 1)))
    );
    setMobileIndex(idx);
  };

  const currentDesktopRoute = expeditions[activeIndex] || expeditions[0];
  const currentMobileRoute = expeditions[mobileIndex] || expeditions[0];

  const desktopIndexDisplay = String(activeIndex + 1).padStart(2, '0');
  const mobileIndexDisplay = String(mobileIndex + 1).padStart(2, '0');
  const totalDisplay = String(expeditions.length).padStart(2, '0');

  return (
    <section
      id="expeditions"
      className="relative bg-[#070809] text-[#FAF8F5] border-t border-white/10"
    >
      {/* 1. Pure Asymmetric Editorial Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-24 sm:pt-32 pb-6 sm:pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: CINEMA_EASE }}
              className="inline-flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#FF5A1F]"
            >
              <span className="h-px w-6 bg-[#FF5A1F]" />
              <span>01 // CURATED TERRITORIES</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.08, ease: CINEMA_EASE }}
              className="mt-4 font-editorial text-[clamp(2.6rem,5.6vw,5rem)] font-light leading-[0.94] tracking-[-0.025em] text-[#FAF8F5] uppercase"
            >
              Untamed{' '}
              <span className="italic font-normal text-[#FAF8F5]/90">
                Territories
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.16, ease: CINEMA_EASE }}
            className="max-w-xs text-[13.5px] leading-relaxed text-[#FAF8F5]/70"
          >
            Five longitudinal routes across Earth’s final frontiers.
          </motion.p>
        </div>
      </div>

      {/* 2. Desktop Sticky Horizontal Scroll Track (md+) */}
      <div ref={scrollContainerRef} className="hidden md:block relative h-[280vh]">
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-7">
          {/* Subtle Parallax Background Watermark */}
          <motion.div
            aria-hidden="true"
            style={{ x: watermarkX }}
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-0 select-none font-editorial text-[16vw] font-light uppercase leading-none tracking-[-0.04em] text-white/[0.018] whitespace-nowrap"
          >
            UNTAMED TERRITORIES
          </motion.div>

          {/* Horizontal Card Gallery Lane */}
          <div
            ref={viewportRef}
            data-cursor="DRAG"
            className="relative z-10 flex flex-1 items-center overflow-hidden"
          >
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max items-center gap-8 lg:gap-10 px-10 xl:px-16 will-change-transform"
            >
              {expeditions.map((expedition) => (
                <ExpeditionCard
                  key={expedition.id}
                  expedition={expedition}
                  onInspect={onSelectExpedition}
                />
              ))}
            </motion.div>
          </div>

          {/* Sleek Terracotta Scroll-Progress Hairline & Live Telemetry Counter */}
          <div className="relative z-20 mx-auto w-full max-w-[1440px] px-10">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-3 shrink-0 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#FAF8F5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
                <span>
                  ROUTE {desktopIndexDisplay} / {totalDisplay} —{' '}
                  <span className="text-[#9CA3AF]">
                    {currentDesktopRoute?.shortLat}
                  </span>
                </span>
              </div>

              <div className="relative h-[1.5px] flex-1 overflow-hidden bg-white/10">
                <motion.div
                  style={{ scaleX: progressScale }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#FF5A1F] via-[#FAF8F5] to-[#38BDF8] shadow-[0_0_12px_rgba(255,90,31,0.65)]"
                />
              </div>

              <div className="hidden lg:flex items-center gap-3 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                <span className="text-[#F4F1EA]/85">
                  {currentDesktopRoute?.title}
                </span>
                <span className="text-white/25">//</span>
                <span>SCROLL TO TRAVERSE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Swipeable Horizontal Snap-Carousel (< 768px) */}
      <div className="md:hidden pb-20">
        <div
          ref={mobileCarouselRef}
          onScroll={handleMobileScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-6 no-scrollbar"
        >
          {expeditions.map((expedition) => (
            <ExpeditionCard
              key={expedition.id}
              expedition={expedition}
              onInspect={onSelectExpedition}
            />
          ))}
        </div>

        <div className="px-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F1EA]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E05A2B]" />
            <span>
              ROUTE {mobileIndexDisplay} / {totalDisplay} —{' '}
              <span className="text-[#9CA3AF]">
                {currentMobileRoute?.shortLat}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {expeditions.map((item, idx) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === mobileIndex
                    ? 'w-5 bg-[#E05A2B]'
                    : 'w-1.5 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
