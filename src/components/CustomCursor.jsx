import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.45 });

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const updatePointerSupport = () => {
      setEnabled(finePointerQuery.matches && window.innerWidth >= 768);
    };

    updatePointerSupport();
    finePointerQuery.addEventListener('change', updatePointerSupport);
    window.addEventListener('resize', updatePointerSupport);

    return () => {
      finePointerQuery.removeEventListener('change', updatePointerSupport);
      window.removeEventListener('resize', updatePointerSupport);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target?.closest?.('[data-cursor]');
      const label = target?.getAttribute?.('data-cursor') || null;
      setCursorLabel(label);
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setCursorLabel(null);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isPill = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.6,
      }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed top-0 left-0 z-[9998] hidden md:flex items-center justify-center will-change-transform"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        className={
          isPill
            ? 'flex items-center gap-1.5 rounded-full bg-[#FAF8F5]/95 px-3.5 py-1.5 text-[#070809] backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.55)] border border-white/50'
            : 'h-4 w-4 rounded-full border border-[#FAF8F5]/75 bg-[#FAF8F5]/15 mix-blend-difference'
        }
      >
        <AnimatePresence mode="wait">
          {cursorLabel && (
            <motion.span
              key={cursorLabel}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16 }}
              className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] whitespace-nowrap"
            >
              {cursorLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
