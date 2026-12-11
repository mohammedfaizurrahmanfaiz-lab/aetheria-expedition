import { forwardRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowRight, Clock, Mountain } from 'lucide-react';
import Magnetic from './Magnetic';

const ExpeditionCard = forwardRef(function ExpeditionCard(
  { expedition, onInspect },
  ref
) {
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
  };

  const spotlightBorder = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255, 90, 31, 0.85), rgba(56, 189, 248, 0.25) 42%, rgba(255, 255, 255, 0.14) 78%)`;
  const spotlightSheen = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(255, 90, 31, 0.12), rgba(56, 189, 248, 0.05) 45%, transparent 72%)`;

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onInspect?.(expedition)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect?.(expedition);
        }
      }}
      aria-label={`Inspect dossier for ${expedition.title}`}
      data-cursor="EXPLORE"
      style={{ background: spotlightBorder }}
      className="group relative w-[88vw] sm:w-[520px] md:w-[620px] lg:w-[700px] h-[520px] sm:h-[620px] md:h-[70vh] min-h-[520px] max-h-[720px] shrink-0 snap-center cursor-pointer rounded-[28px] p-[1px] transition-shadow duration-500 shadow-[0_24px_70px_rgba(0,0,0,0.72)] hover:shadow-[0_32px_90px_rgba(0,0,0,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
    >
      {/* Inner Card Surface */}
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[27px] bg-[#121417] p-6 sm:p-9">
        {/* Full-bleed Expedition Photography */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={expedition.image}
            alt={`${expedition.title} — ${expedition.region}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-cinema group-hover:scale-105 brightness-[0.92] contrast-[1.05]"
          />
          {/* Directional Legibility Scrims (Preserves image vibrancy) */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070809]/85 via-[#070809]/30 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#070809]/60 to-transparent" />
        </div>

        {/* Dual-Tone Cursor Sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightSheen }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top Row: Charcoal Glass Telemetry Pills (Details appear sharper on hover) */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121417]/75 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#FAF8F5] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
            <span>{expedition.difficulty}</span>
          </span>

          <div className="flex items-center gap-2 opacity-80 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121417]/75 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.14em] text-[#FAF8F5]/90 backdrop-blur-xl">
              <Clock className="h-3 w-3 text-[#FF5A1F]" />
              <span>{expedition.duration}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#121417]/75 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.14em] text-[#FAF8F5]/90 backdrop-blur-xl">
              <Mountain className="h-3 w-3 text-[#38BDF8]" />
              <span>{expedition.elevationGain}</span>
            </span>
          </div>
        </div>

        {/* Bottom Row: Editorial Title + Punchy 6-to-10-Word Micro-Caption */}
        <div className="relative z-10 flex flex-col">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#FAF8F5]/75">
            <span>
              {expedition.code} // {expedition.region}
            </span>
            <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 text-[#38BDF8]/90">
              {expedition.shortLat}
            </span>
          </div>

          <h3 className="font-editorial text-[2.1rem] sm:text-[2.65rem] font-normal leading-[1.0] tracking-[-0.015em] text-[#FAF8F5]">
            {expedition.title}
          </h3>

          <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] leading-snug text-[#FAF8F5]/80">
            {expedition.hook}
          </p>

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/15 pt-4">
            <span className="whitespace-nowrap font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-[#9CA3AF]">
              WINDOW // {expedition.season}
            </span>

            <Magnetic strength={0.22}>
              <span className="group/btn inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-[#121417]/80 px-3.5 sm:px-4 py-2 text-[11.5px] sm:text-[12px] font-medium tracking-[0.03em] text-[#FAF8F5] backdrop-blur-xl transition-all duration-300 group-hover:border-[#FF5A1F]/70 group-hover:bg-[#FF5A1F]/20">
                <span>Inspect Dossier</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#FF5A1F] transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Magnetic>
          </div>
        </div>
      </div>
    </motion.article>
  );
});

export default ExpeditionCard;
