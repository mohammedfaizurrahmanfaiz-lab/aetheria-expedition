import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { WILD_GALLERY_ITEMS } from '../data/terrains';

const CINEMA_EASE = [0.16, 1, 0.3, 1];

// Generous asymmetric spans so each photograph commands dedicated viewport space
const LAYOUT_CLASSES = {
  'ridge-climber': 'md:col-span-7 md:col-start-1',
  'misty-ridges': 'md:col-span-7 md:col-start-6 md:mt-20',
  'desert-caravan': 'md:col-span-8 md:col-start-1',
  'ocean-cliffs': 'md:col-span-6 md:col-start-7 md:mt-16',
  'northern-lights': 'md:col-span-12 md:mt-10',
};

const ASPECT_OVERRIDES = {
  'ridge-climber': 'aspect-[4/3] sm:aspect-[16/11]',
  'misty-ridges': 'aspect-[16/10]',
  'desert-caravan': 'aspect-[16/10]',
  'ocean-cliffs': 'aspect-[4/4] sm:aspect-[5/4]',
  'northern-lights': 'aspect-[16/9] md:aspect-[21/10]',
};

function GalleryFrame({ item, isDimmed, onHoverChange, parallaxY }) {
  return (
    <motion.figure
      style={parallaxY ? { y: parallaxY } : undefined}
      onMouseEnter={() => onHoverChange(item.id)}
      onMouseLeave={() => onHoverChange(null)}
      data-cursor="VIEW"
      className={`group relative ${LAYOUT_CLASSES[item.id] || ''} transition-opacity duration-500 ${
        isDimmed ? 'opacity-45' : 'opacity-100'
      }`}
    >
      {/* Tactile Vertical Clip-Path & Scale Reveal */}
      <motion.div
        initial={{ clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.45 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.05, ease: CINEMA_EASE }}
        className={`relative w-full overflow-hidden rounded-2xl bg-[#121417] border border-white/15 ${
          ASPECT_OVERRIDES[item.id] || item.aspectClass
        }`}
      >
        <motion.img
          src={item.image}
          alt={`${item.title} — ${item.location}`}
          loading="lazy"
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.25, ease: CINEMA_EASE }}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-cinema group-hover:scale-[1.04] brightness-[0.94] contrast-[1.05]"
        />

        {/* Directional Legibility Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070809]/85 via-[#070809]/20 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95"
        />

        {/* Top-Left Plate Number */}
        <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-white/15 bg-[#121417]/75 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#FAF8F5]/90 backdrop-blur-xl">
          {item.code}
        </div>

        {/* Minimal Floating Charcoal Glass Location Label */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3">
          <div className="rounded-2xl border border-white/15 bg-[#121417]/80 px-4 py-2.5 backdrop-blur-xl transition-all duration-500 translate-y-1 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 group-hover:border-[#FF5A1F]/55">
            <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#FF5A1F]">
              <MapPin className="h-3 w-3" />
              <span>{item.location}</span>
            </div>
            <figcaption className="mt-1 font-editorial text-xl sm:text-2xl font-light text-[#FAF8F5]">
              {item.title}
            </figcaption>
          </div>

          <span className="hidden sm:inline-block rounded-full border border-white/15 bg-[#121417]/80 px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-[#38BDF8]/90 backdrop-blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            {item.coordinates}
          </span>
        </div>
      </motion.div>
    </motion.figure>
  );
}

export default function WildGallery() {
  const galleryRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    const checkViewport = () => setEnableParallax(window.innerWidth >= 768);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start end', 'end start'],
  });

  const oddColumnY = useTransform(scrollYProgress, [0, 1], [44, -72]);
  const evenColumnY = useTransform(scrollYProgress, [0, 1], [-12, 22]);

  return (
    <section
      id="gallery"
      ref={galleryRef}
      className="relative bg-[#070809] text-[#FAF8F5] pt-28 sm:pt-40 pb-24 sm:pb-36 px-5 sm:px-10 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Section Header */}
        <div className="mb-16 sm:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: CINEMA_EASE }}
              className="inline-flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#FF5A1F]"
            >
              <span className="h-px w-6 bg-[#FF5A1F]" />
              <span>03 // FIELD EXHIBITION</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.08, ease: CINEMA_EASE }}
              className="mt-4 font-editorial text-[clamp(2.6rem,5.6vw,5rem)] font-light leading-[0.94] tracking-[-0.025em] text-[#FAF8F5] uppercase"
            >
              Captured in{' '}
              <span className="italic font-normal text-[#FAF8F5]/90">
                The Wild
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
            Medium-format frames from Earth’s untamed edges.
          </motion.p>
        </div>

        {/* Asymmetric Multi-Speed Parallax Photo Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-20 md:gap-y-32 md:gap-x-8 lg:gap-x-12 items-start">
          {WILD_GALLERY_ITEMS.map((item) => {
            const parallaxY = enableParallax
              ? item.column === 'odd'
                ? oddColumnY
                : evenColumnY
              : undefined;

            return (
              <GalleryFrame
                key={item.id}
                item={item}
                isDimmed={hoveredId !== null && hoveredId !== item.id}
                onHoverChange={setHoveredId}
                parallaxY={parallaxY}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
