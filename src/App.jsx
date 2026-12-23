import React, { useState, useEffect, useCallback } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroReference from './components/HeroReference';
import AboutZeroGravity from './components/AboutZeroGravity';
import KineticManifesto from './components/KineticManifesto';
import CurvedRibbonCarousel from './components/CurvedRibbonCarousel';
import ArchitectureStack from './components/ArchitectureStack';
import StatCounters from './components/StatCounters';
import ServicesAccordion from './components/ServicesAccordion';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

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
    scrollToTopInstant();
    setLoading(false);
  }, [scrollToTopInstant]);

  return (
    <div className="relative w-full min-h-screen bg-[#1A1A1A] text-white selection:bg-[#22D3EE] selection:text-black overflow-x-hidden">
      {/* Initial Boot Preloader */}
      {loading && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Dot Custom Cursor */}
      <CustomCursor />

      {/* Floating Pill Navigation */}
      <Navbar />

      {/* Alternating Light / Dark Portfolio Sections */}
      <main className="w-full overflow-x-hidden">
        {/* 1. Light: 3D Editorial Hero */}
        <HeroReference />

        {/* 2. Dark: About Me & Flashlight Portrait */}
        <AboutZeroGravity />

        {/* 3. Light: Design Philosophy Manifesto */}
        <KineticManifesto />

        {/* 4. Dark: Interactive Projects Carousel */}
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
    </div>
  );
}
