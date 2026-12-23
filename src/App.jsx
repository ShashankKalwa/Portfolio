import React, { useState, useEffect, useCallback } from 'react';
import usePrefersReducedMotion, { getPrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import ClickSpark from './components/reactbits/ClickSpark';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroReference from './components/HeroReference';
import TechLogoStrip from './components/TechLogoStrip';
import AboutZeroGravity from './components/AboutZeroGravity';
import KineticManifesto from './components/KineticManifesto';
import CurvedRibbonCarousel from './components/CurvedRibbonCarousel';
import ArchitectureStack from './components/ArchitectureStack';
import StatCounters from './components/StatCounters';
import ServicesAccordion from './components/ServicesAccordion';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

const PRELOADER_SESSION_KEY = 'shashank_portfolio_preloader_seen';

function shouldShowPreloader() {
  if (typeof window === 'undefined' || getPrefersReducedMotion()) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [loading, setLoading] = useState(shouldShowPreloader);

  const scrollToTopInstant = useCallback(() => {
    const html = document.documentElement;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      html.scrollTop = 0;
      html.style.scrollBehavior = '';
    });
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    scrollToTopInstant();

    const handleBeforeUnload = () => {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [scrollToTopInstant]);

  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : '';
    if (!loading) {
      scrollToTopInstant();
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [loading, scrollToTopInstant]);

  const handlePreloaderComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }
    scrollToTopInstant();
    setLoading(false);
  }, [scrollToTopInstant]);

  return (
    <ClickSpark
      sparkColor={['#C8705D', '#22D3EE']}
      sparkSize={10}
      sparkRadius={18}
      sparkCount={6}
      sparkWidth={1.5}
      duration={360}
      disabled={prefersReducedMotion}
    >
      <div className="relative w-full min-h-screen bg-[#1A1A1A] text-white selection:bg-[#22D3EE] selection:text-black overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#18181B] focus:text-white focus:font-mono focus:text-xs focus:font-bold focus:border focus:border-[#22D3EE]"
        >
          Skip to main content
        </a>

        {/* Initial Boot Preloader */}
        {loading && <Preloader onComplete={handlePreloaderComplete} />}

        {/* Dot Custom Cursor */}
        <CustomCursor />

        {/* Floating Pill Navigation */}
        <Navbar />

        {/* Alternating Light / Dark Portfolio Sections */}
        <main id="main-content" tabIndex={-1} className="w-full overflow-x-hidden outline-none">
          {/* 1. Light: 3D Editorial Hero + Tech Stack Strip */}
          <HeroReference />
          <TechLogoStrip />

          {/* 2. Dark: About Me & Flashlight Portrait */}
          <AboutZeroGravity />

          {/* 3. Light: Design Philosophy Manifesto */}
          <KineticManifesto />

          {/* 4. Dark: Flagship Project Case Study */}
          <CurvedRibbonCarousel />

          {/* 5. Light: Tech Matrix */}
          <ArchitectureStack />

          {/* 6. Dark: Engineering Metrics */}
          <StatCounters />

          {/* 7. Light: Services & Capabilities */}
          <ServicesAccordion />
        </main>

        {/* 8. Dark: Emerald Footer & Contact */}
        <Footer />

        {/* Floating Scroll-to-Top Button */}
        <BackToTop />
      </div>
    </ClickSpark>
  );
}
