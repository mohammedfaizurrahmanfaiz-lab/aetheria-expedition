import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import PreloaderCurtain from './components/PreloaderCurtain';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SignatureExpeditions from './components/SignatureExpeditions';
import TerrainsInMotion from './components/TerrainsInMotion';
import WildGallery from './components/WildGallery';
import ChroniclesOfScale from './components/ChroniclesOfScale';
import KineticClosing from './components/KineticClosing';
import ExpeditionDossierDrawer from './components/ExpeditionDossierDrawer';
import { alpineWind } from './utils/ambientWind';

export default function App() {
  const lenisRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [dossierExpedition, setDossierExpedition] = useState(null);
  const [audioActive, setAudioActive] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      alpineWind.dispose();
    };
  }, []);

  const handleToggleAudio = () => {
    const playing = alpineWind.toggle();
    setAudioActive(playing);
  };

  const scrollToSection = (selector) => {
    if (selector === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.5 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.45 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070809] text-[#FAF8F5]">
      {/* Signature 1.4s Opening Preloader Curtain */}
      <PreloaderCurtain onReveal={() => setRevealed(true)} />

      {/* Fixed 35mm Film Grain Overlay (opacity: 0.03, pointer-events: none) */}
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* Spring-Animated Interactive Cursor Follower (Desktop Only) */}
      <CustomCursor />

      {/* Minimalist Floating Gallery Navigation */}
      <Navbar
        onNavigate={scrollToSection}
        audioActive={audioActive}
        onToggleAudio={handleToggleAudio}
      />

      {/* Main Exhibition Flow */}
      <main>
        <Hero
          onScrollDescend={() => scrollToSection('#expeditions')}
          audioActive={audioActive}
          revealed={revealed}
        />

        {/* Section 2: Signature Expeditions Sticky Horizontal Scroll Showcase */}
        <SignatureExpeditions
          onSelectExpedition={(exp) => setDossierExpedition(exp)}
        />

        {/* Section 3A: Terrains in Motion — Full-Bleed Scene Switcher + Ambient Video */}
        <TerrainsInMotion />

        {/* Section 3B: Captured in the Wild — Asymmetric Parallax Photo Collage */}
        <WildGallery />

        {/* Section 4: Pinned Split-Screen "Chronicles of Scale" */}
        <ChroniclesOfScale />
      </main>

      {/* Section 5: Dual-Direction Velocity Marquee & Monumental Minimalist Footer */}
      <KineticClosing
        onBackToTop={() => scrollToSection('#top')}
        onStepIntoUnknown={() => scrollToSection('#expeditions')}
      />

      {/* Expandable Editorial Expedition Dossier Drawer */}
      <ExpeditionDossierDrawer
        expedition={dossierExpedition}
        onClose={() => setDossierExpedition(null)}
      />
    </div>
  );
}
