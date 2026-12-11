import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PreloaderCurtain({ onReveal }) {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const duration = 1150;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth easeOutQuart progression 0 -> 100
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      setPercent(val);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onReveal?.();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onReveal]);

  const paddedPercent = String(percent).padStart(2, '0');

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col justify-between bg-[#070809] px-6 sm:px-12 py-8 sm:py-10 text-[#FAF8F5] pointer-events-none select-none will-change-transform"
        >
          {/* Subtle dual warm/cool radial depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              background:
                'radial-gradient(circle at 30% 40%, rgba(255,90,31,0.12), transparent 52%), radial-gradient(circle at 75% 65%, rgba(56,189,248,0.08), transparent 50%)',
            }}
          />

          {/* Top Bar */}
          <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.26em] text-[#9CA3AF]">
            <span className="text-[#FAF8F5]/90">AETHERIA // MONOGRAPH IV</span>
            <span>45.9237° N · 6.8694° E</span>
          </div>

          {/* Center Horizon Line & Compass Reticle */}
          <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#FF5A1F]" />
              <span className="font-editorial text-2xl sm:text-3xl font-light tracking-[0.18em] text-[#FAF8F5] uppercase">
                Aetheria
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#38BDF8]/80" />
            </div>

            {/* Animated Horizon Progress Track */}
            <div className="relative h-[1.5px] w-full overflow-hidden bg-white/10">
              <div
                style={{ transform: `scaleX(${percent / 100})` }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#FF5A1F] via-[#FAF8F5] to-[#38BDF8] shadow-[0_0_16px_rgba(255,90,31,0.75)] transition-transform duration-75"
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
              <span>CALIBRATING HORIZON</span>
              <span className="text-[#FAF8F5]">{paddedPercent} — 100</span>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="relative flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#9CA3AF]/75">
            <span>VISUAL EXPEDITION EXHIBITION</span>
            <span className="text-[#FF5A1F]">MMXXVI</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
