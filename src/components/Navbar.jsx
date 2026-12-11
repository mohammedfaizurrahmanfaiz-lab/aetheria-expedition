import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Magnetic from './Magnetic';

const NAV_LINKS = [
  { label: 'Territories', target: '#expeditions', index: '01' },
  { label: 'Atmosphere', target: '#terrains', index: '02' },
  { label: 'Chronicles', target: '#chronicles', index: '03' },
];

function AetheriaMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="16"
        cy="16"
        r="13.5"
        stroke="rgba(244, 241, 234, 0.28)"
        strokeWidth="1"
      />
      <line x1="16" y1="0.5" x2="16" y2="4" stroke="#FF5A1F" strokeWidth="1.25" />
      <line x1="16" y1="28" x2="16" y2="31.5" stroke="rgba(250, 248, 245, 0.35)" strokeWidth="1" />
      <line x1="0.5" y1="16" x2="4" y2="16" stroke="rgba(250, 248, 245, 0.35)" strokeWidth="1" />
      <line x1="28" y1="16" x2="31.5" y2="16" stroke="rgba(250, 248, 245, 0.35)" strokeWidth="1" />
      <path
        d="M7.5 21.5L14.2 10.2L18.4 16.9L21.1 13.1L25 21.5"
        stroke="#FAF8F5"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14.2" cy="7.2" r="1.3" fill="#FF5A1F" />
    </svg>
  );
}

function SoundwaveBars({ active }) {
  const barConfigs = [
    { heights: ['3px', '12px', '5px', '9px', '3px'], duration: 0.9 },
    { heights: ['5px', '15px', '7px', '12px', '5px'], duration: 0.72 },
    { heights: ['3px', '10px', '14px', '6px', '3px'], duration: 1.05 },
    { heights: ['5px', '13px', '4px', '11px', '5px'], duration: 0.8 },
  ];

  return (
    <div className="flex items-center gap-[2.5px] h-4" aria-hidden="true">
      {barConfigs.map((bar, idx) => (
        <motion.span
          key={idx}
          animate={
            active
              ? {
                  height: bar.heights,
                  opacity: [0.65, 1, 0.75, 1, 0.65],
                }
              : {
                  height: idx === 1 || idx === 2 ? '6px' : '4px',
                  opacity: 0.45,
                }
          }
          transition={
            active
              ? {
                  duration: bar.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.08,
                }
              : { duration: 0.35 }
          }
          className={`w-[1.5px] rounded-full ${
            active ? 'bg-[#FF5A1F]' : 'bg-[#FAF8F5]'
          }`}
        />
      ))}
    </div>
  );
}

function NavItem({ item, onNavigate }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Magnetic strength={0.22}>
      <a
        href={item.target}
        data-cursor="VIEW"
        onClick={(e) => {
          e.preventDefault();
          onNavigate?.(item.target);
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative inline-flex items-center gap-1.5 px-1 py-1.5 text-[12.5px] font-medium tracking-[0.06em] text-[#FAF8F5]/80 transition-colors duration-300 hover:text-[#FAF8F5]"
      >
        <span className="font-mono text-[9px] tracking-[0.12em] text-[#FF5A1F] opacity-0 transition-all duration-300 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0">
          {item.index}
        </span>
        <span>{item.label}</span>

        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            scaleX: hovered ? 1 : 0,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0.5 left-1 right-1 h-[1px] origin-left bg-gradient-to-r from-[#FF5A1F] to-[#38BDF8]/80"
        />
      </a>
    </Magnetic>
  );
}

export default function Navbar({ onNavigate, audioActive, onToggleAudio }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 px-4 sm:px-8 pointer-events-none">
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Primary Navigation"
        className="pointer-events-auto mx-auto flex max-w-4xl items-center justify-between rounded-full bg-[#121417]/75 px-3.5 sm:px-5 py-2 backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_20px_50px_-15px_rgba(0,0,0,0.78)]"
      >
        {/* Left: Custom Compass/Peak Logo + Minimal Wordmark */}
        <Magnetic strength={0.18}>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#top');
            }}
            className="flex items-center gap-2.5 py-1 pr-2 group"
            aria-label="Aetheria Home"
          >
            <motion.div
              whileHover={{ rotate: 18 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <AetheriaMark />
            </motion.div>
            <span className="text-[12px] sm:text-[13px] font-semibold tracking-[0.26em] text-[#FAF8F5] whitespace-nowrap">
              AETHERIA
            </span>
          </a>
        </Magnetic>

        {/* Center: 3 Clean Anchor Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <NavItem key={item.label} item={item} onNavigate={onNavigate} />
          ))}
        </div>

        {/* Right: Subtle Ambient Soundwave / Theme-Glow Toggle + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <Magnetic strength={0.22}>
            <button
              type="button"
              data-cursor="VIEW"
              onClick={onToggleAudio}
              aria-pressed={audioActive}
              aria-label={
                audioActive
                  ? 'Mute ambient wind and glow'
                  : 'Activate ambient wind and glow'
              }
              className={`group relative flex items-center gap-2.5 rounded-full px-3 sm:px-3.5 py-2 border transition-all duration-500 ${
                audioActive
                  ? 'bg-[#FF5A1F]/15 border-[#FF5A1F]/55 shadow-[0_0_24px_rgba(255,90,31,0.32)]'
                  : 'bg-white/[0.04] border-white/15 hover:border-[#38BDF8]/40'
              }`}
            >
              <SoundwaveBars active={audioActive} />
              <span className="hidden sm:inline font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#FAF8F5]/85">
                {audioActive ? 'AMBIENT ON' : 'AMBIENT'}
              </span>
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                  audioActive
                    ? 'bg-[#FF5A1F] shadow-[0_0_8px_#FF5A1F]'
                    : 'bg-[#38BDF8]/60'
                }`}
              />
            </button>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#F4F1EA] transition-colors hover:bg-white/10"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Glassmorphic Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto md:hidden mx-auto mt-3 max-w-4xl rounded-3xl bg-[#0B0D0E]/95 p-4 backdrop-blur-xl border border-white/10 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.target}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.04 }}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate?.(item.target);
                  }}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-[#F4F1EA]/90 transition-colors hover:bg-white/5"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#E05A2B]">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
