import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { CHRONICLES_CHAPTERS } from '../data/chronicles';

const CINEMA_EASE = [0.16, 1, 0.3, 1];

function DesktopChapter({ chapter, index, scrollYProgress }) {
  const ranges = [
    [0, 0.12, 0.34, 0.45],
    [0.24, 0.42, 0.62, 0.78],
    [0.58, 0.74, 0.92, 1],
  ];
  const [r0, r1, r2, r3] = ranges[index] || ranges[0];

  const opacity = useTransform(
    scrollYProgress,
    [r0, r1, r2, r3],
    index === 0
      ? [1, 1, 0.25, 0.25]
      : index === 2
        ? [0.25, 1, 1, 1]
        : [0.25, 1, 1, 0.25]
  );

  const y = useTransform(
    scrollYProgress,
    [r0, r1, r2, r3],
    index === 0 ? [0, 0, -18, -24] : [22, 0, 0, -18]
  );

  return (
    <motion.article
      style={{ opacity, y }}
      className="flex min-h-[76vh] flex-col justify-center py-12"
    >
      <div className="inline-flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#FF5A1F]">
        <span>{chapter.index} //</span>
        <span className="text-[#FAF8F5]/80">{chapter.location}</span>
      </div>

      <h3 className="mt-4 font-editorial text-4xl lg:text-5xl xl:text-[3.75rem] font-light leading-[1.0] tracking-[-0.02em] text-[#FAF8F5]">
        {chapter.title}
      </h3>

      <p className="mt-5 max-w-md text-[15px] lg:text-[16px] leading-relaxed text-[#FAF8F5]/80 font-light">
        {chapter.reflection}
      </p>

      <div className="mt-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-[#121417]/75 px-3.5 py-1.5 backdrop-blur-xl font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#9CA3AF]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
        <span>
          {chapter.coordinates} // {chapter.elevation}
        </span>
      </div>
    </motion.article>
  );
}

export default function ChroniclesOfScale() {
  const splitRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    CHRONICLES_CHAPTERS.forEach((item) => {
      const img = new Image();
      img.src = item.image;
    });
  }, []);

  const { scrollYProgress } = useScroll({
    target: splitRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) {
      setActiveIndex(0);
    } else if (latest < 0.68) {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  });

  const activeChapter =
    CHRONICLES_CHAPTERS[activeIndex] || CHRONICLES_CHAPTERS[0];

  return (
    <section
      id="chronicles"
      className="relative bg-[#070809] text-[#FAF8F5] border-t border-white/10"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 pt-24 sm:pt-32 pb-8 sm:pb-12">
        <div className="inline-flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#FF5A1F]">
          <span className="h-px w-6 bg-[#FF5A1F]" />
          <span>04 // CHRONICLES OF SCALE</span>
        </div>
        <h2 className="mt-4 font-editorial text-[clamp(2.5rem,5.2vw,4.6rem)] font-light leading-[0.95] tracking-[-0.025em] text-[#FAF8F5] uppercase">
          Solitude &amp;{' '}
          <span className="italic font-normal text-[#FAF8F5]/90">
            Perspective
          </span>
        </h2>
      </div>

      {/* Desktop Pinned Split-Screen Choreography (md+) */}
      <div
        ref={splitRef}
        className="hidden md:block relative mx-auto max-w-[1440px] px-10 pb-24"
      >
        <div className="grid grid-cols-12 gap-10 lg:gap-16 items-start min-h-[240vh]">
          {/* Left Column: Sticky Expansive Visual Frame (~82vh) */}
          <div className="col-span-7 sticky top-[9vh]">
            <div
              data-cursor="VIEW"
              className="relative h-[82vh] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#121417] shadow-[0_32px_90px_rgba(0,0,0,0.82)]"
            >
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: CINEMA_EASE }}
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src={activeChapter.image}
                    alt={`${activeChapter.title} — ${activeChapter.location}`}
                    className="h-full w-full object-cover object-center brightness-[0.92] contrast-[1.05]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Directional Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070809]/85 via-[#070809]/20 to-transparent"
              />

              {/* Delicate Vertical Warm-to-Cool Progress Line Along Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-8 bottom-8 w-[1.5px] overflow-hidden bg-white/15"
              >
                <motion.div
                  style={{ scaleY: scrollYProgress }}
                  className="h-full w-full origin-top bg-gradient-to-b from-[#FF5A1F] via-[#FAF8F5] to-[#38BDF8]"
                />
              </div>

              {/* Minimal Charcoal Glass Corner Caption */}
              <div className="pointer-events-none absolute inset-x-8 bottom-6 flex items-end justify-between gap-4 pl-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5A1F]">
                    CHAPTER {activeChapter.index} / 03
                  </div>
                  <div className="mt-1 font-editorial text-2xl lg:text-3xl font-light text-[#FAF8F5]">
                    {activeChapter.title}
                  </div>
                </div>
                <span className="rounded-full border border-white/15 bg-[#121417]/80 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#38BDF8]/90 backdrop-blur-xl">
                  {activeChapter.coordinates}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Scrolling Poetic Editorial Chapters */}
          <div className="col-span-5 flex flex-col">
            {CHRONICLES_CHAPTERS.map((chapter, idx) => (
              <DesktopChapter
                key={chapter.id}
                chapter={chapter}
                index={idx}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Dedicated Full-Presence Stack (< 768px) */}
      <div className="md:hidden space-y-16 px-5 pb-24">
        {CHRONICLES_CHAPTERS.map((chapter) => (
          <motion.article
            key={chapter.id}
            initial={{ opacity: 0.35, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: CINEMA_EASE }}
            className="space-y-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#121417]">
              <img
                src={chapter.image}
                alt={`${chapter.title} — ${chapter.location}`}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070809]/85 via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#FAF8F5]/90">
                <span className="text-[#FF5A1F]">CHAPTER {chapter.index}</span>
                <span className="text-[#38BDF8]">{chapter.elevation}</span>
              </div>
            </div>

            <div>
              <h3 className="font-editorial text-3xl font-light text-[#FAF8F5]">
                {chapter.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#FAF8F5]/75">
                {chapter.reflection}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
