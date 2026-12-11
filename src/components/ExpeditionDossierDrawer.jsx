import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Compass,
  MapPin,
  Mountain,
  ShieldAlert,
  X,
} from 'lucide-react';

const CINEMA_EASE = [0.16, 1, 0.3, 1];

export default function ExpeditionDossierDrawer({
  expedition,
  onClose,
  onExploreTerrains,
}) {
  useEffect(() => {
    if (!expedition) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expedition, onClose]);

  return (
    <AnimatePresence>
      {expedition && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-drawer-title"
            data-lenis-prevent
            initial={{ x: '100%', opacity: 0.6 }}
            animate={{ x: '0%', opacity: 1 }}
            exit={{ x: '100%', opacity: 0.6 }}
            transition={{ duration: 0.55, ease: CINEMA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-[#070809]/95 border-l border-white/15 shadow-[-24px_0_90px_rgba(0,0,0,0.92)]"
          >
            {/* Hero Banner */}
            <div className="relative h-64 sm:h-72 w-full shrink-0 overflow-hidden">
              <img
                src={expedition.image}
                alt={expedition.title}
                className="h-full w-full object-cover object-center brightness-[0.84]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E] via-[#0B0D0E]/45 to-black/35" />

              {/* Top Bar inside Banner */}
              <div className="absolute top-5 inset-x-5 sm:inset-x-7 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F1EA] backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E05A2B]" />
                  <span>
                    DOSSIER {expedition.code} // {expedition.category}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dossier"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#F4F1EA] backdrop-blur-md transition-colors hover:border-[#E05A2B]/60 hover:bg-[#E05A2B]/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Title Lockup in Banner */}
              <div className="absolute bottom-5 inset-x-5 sm:inset-x-7">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E05A2B]">
                  <MapPin className="h-3 w-3" />
                  <span>{expedition.fullCoordinates}</span>
                </div>
                <h2
                  id="dossier-drawer-title"
                  className="mt-1.5 font-editorial text-3xl sm:text-5xl font-light tracking-[-0.02em] text-[#F4F1EA]"
                >
                  {expedition.title}
                </h2>
              </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 space-y-8 px-5 sm:px-8 py-6 sm:py-8">
              {/* Telemetry Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-[1.4fr_0.85fr_0.95fr_0.95fr] gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                    Difficulty
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-[#F4F1EA] whitespace-nowrap">
                    <ShieldAlert className="h-3 w-3 text-[#E05A2B] shrink-0" />
                    <span>{expedition.difficulty}</span>
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                    Duration
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#F4F1EA]">
                    <Calendar className="h-3 w-3 text-[#E05A2B] shrink-0" />
                    <span>{expedition.duration}</span>
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                    Elevation Gain
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#F4F1EA]">
                    <Mountain className="h-3 w-3 text-[#E05A2B] shrink-0" />
                    <span>{expedition.elevationGain}</span>
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                    Optimal Window
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#F4F1EA]">
                    <Compass className="h-3 w-3 text-[#E05A2B] shrink-0" />
                    <span>{expedition.season}</span>
                  </div>
                </div>
              </div>

              {/* Overview */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                  Route Briefing
                </div>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#F4F1EA]/85">
                  {expedition.overview}
                </p>
              </div>

              {/* Day-by-Day Micro-Itinerary Timeline */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                    Day-by-Day Micro-Itinerary
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#E05A2B]">
                    {expedition.itinerary.length} Phases
                  </span>
                </div>

                <div className="relative space-y-5 pl-6 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#E05A2B] before:via-white/20 before:to-transparent">
                  {expedition.itinerary.map((phase, idx) => (
                    <motion.div
                      key={phase.days}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.12 + idx * 0.07,
                        ease: CINEMA_EASE,
                      }}
                      className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-white/20"
                    >
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[23px] top-5 h-2.5 w-2.5 rounded-full border border-[#E05A2B] bg-[#0B0D0E] shadow-[0_0_12px_rgba(224,90,43,0.65)]"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E05A2B]">
                          {phase.days}
                        </span>
                        <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.14em] text-[#9CA3AF]">
                          CAMP ALT // {phase.altitude}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-[15px] font-semibold text-[#F4F1EA]">
                        {phase.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#9CA3AF]">
                        {phase.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Climate & Gear Readiness Telemetry Bars */}
              <div>
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                  Climate &amp; Gear Readiness Telemetry
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  {expedition.readiness.map((metric, idx) => (
                    <div key={metric.label}>
                      <div className="mb-2 flex items-center justify-between text-[12px]">
                        <span className="text-[#F4F1EA]/85">{metric.label}</span>
                        <span className="font-mono text-[11px] text-[#E05A2B]">
                          {metric.value}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: metric.value / 100 }}
                          transition={{
                            duration: 0.85,
                            delay: 0.2 + idx * 0.09,
                            ease: CINEMA_EASE,
                          }}
                          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#E05A2B] to-[#F07143]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Exhibition Action Bar */}
            <div className="sticky bottom-0 z-10 border-t border-white/10 bg-[#0B0D0E]/95 px-5 sm:px-8 py-4 backdrop-blur-xl">
              <button
                type="button"
                data-cursor="VIEW"
                onClick={onClose}
                className="group flex w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-[12.5px] font-mono uppercase tracking-[0.18em] text-[#F4F1EA] transition-all duration-300 hover:border-[#E05A2B]/60 hover:bg-[#E05A2B]/15"
              >
                <span>Return to Exhibition</span>
                <ArrowUpRight className="h-4 w-4 text-[#E05A2B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
