import React, { useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Globe, ArrowUpRight, Download } from 'lucide-react';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

export default function HeroReference() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef(null);
  const layer0Ref = useRef(null);
  const layer1Ref = useRef(null);
  const portraitRef = useRef(null);

  useEffect(() => {
    const applyTransforms = (x, y, withTransition) => {
      const rotX = -y * 7;
      const rotY = x * 9;
      const rotZ = -2.5 + x * 1.5;
      const transition = withTransition ? 'transform 0.25s ease-out' : 'none';

      if (layer0Ref.current) {
        layer0Ref.current.style.transition = transition;
        layer0Ref.current.style.transform = `translate3d(${(-x * 24).toFixed(1)}px, ${(-y * 14).toFixed(1)}px, -80px) rotateX(${(rotX * 0.55).toFixed(2)}deg) rotateY(${(rotY * 0.55).toFixed(2)}deg)`;
      }
      if (layer1Ref.current) {
        layer1Ref.current.style.transition = transition;
        layer1Ref.current.style.transform = `translateX(-50%) translate3d(${(-x * 8).toFixed(1)}px, ${(-y * 6).toFixed(1)}px, 0px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
      }
      if (portraitRef.current) {
        portraitRef.current.style.transition = transition;
        portraitRef.current.style.transform = `translate3d(${(x * 16).toFixed(1)}px, ${(y * 6).toFixed(1)}px, 50px)`;
      }
    };

    if (prefersReducedMotion) {
      if (layer0Ref.current) {
        layer0Ref.current.style.transition = 'none';
        layer0Ref.current.style.transform = 'translate3d(0px, 0px, -80px)';
      }
      if (layer1Ref.current) {
        layer1Ref.current.style.transition = 'none';
        layer1Ref.current.style.transform = 'translateX(-50%) rotateZ(-2.5deg)';
      }
      if (portraitRef.current) {
        portraitRef.current.style.transition = 'none';
        portraitRef.current.style.transform = 'none';
      }
      return undefined;
    }

    const el = containerRef.current;
    if (!el) return undefined;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let leaving = false;

    const flush = () => {
      rafId = 0;
      applyTransforms(targetX, targetY, leaving);
    };

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      leaving = false;
      if (!rafId) rafId = requestAnimationFrame(flush);
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
      leaving = true;
      if (!rafId) rafId = requestAnimationFrame(flush);
    };

    el.addEventListener('pointermove', handleMouseMove, { passive: true });
    el.addEventListener('pointerleave', handleMouseLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', handleMouseMove);
      el.removeEventListener('pointerleave', handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  const marqueeItems = [0, 1, 2, 3];

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#EDE7DF] text-[#18181B] overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-5 px-4 sm:px-8 md:px-12 select-none perspective-1500"
    >
      {/* Top Editorial Bar */}
      <div className="relative z-30 w-full max-w-7xl mx-auto flex items-center justify-between text-[10px] sm:text-xs font-mono tracking-widest text-[#18181B]/60 uppercase pt-1 border-b border-black/10 pb-2.5">
        <span>PORTFOLIO 2026</span>
        <span className="hidden md:block">FULL-STACK &amp; AI SYSTEMS</span>
        <span>KOLHAPUR, INDIA</span>
      </div>

      {/* Target Role & Graduation Banner near Name (visible above the fold on mobile) */}
      <div className="relative z-30 w-full max-w-7xl mx-auto flex justify-center pt-3">
        <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/80 border border-black/15 shadow-sm text-center">
          <span className="w-2 h-2 rounded-full bg-[#C8705D] flex-shrink-0" aria-hidden="true" />
          <span className="text-[11px] sm:text-xs md:text-sm font-space font-semibold tracking-tight text-[#18181B]">
            Full-Stack Web Developer with AI &middot; Class of June 2027
          </span>
        </div>
      </div>

      {/* Main 3D Layered Stage */}
      <div className="relative flex-1 flex items-end justify-center w-full max-w-7xl mx-auto overflow-visible">
        {/* LAYER 0 (Deepest Plane): Oversized Layered Background Typography with Inverse 3D Parallax */}
        <div
          ref={layer0Ref}
          aria-hidden="true"
          className="absolute inset-y-0 -inset-x-[8vw] flex flex-col justify-center gap-3 sm:gap-5 pointer-events-none z-0 preserve-3d will-change-transform"
          style={{ transform: 'translate3d(0px, 0px, -80px)' }}
        >
          {/* Upper Oversized Outlined Counter-Scrolling Marquee */}
          <div className="w-full overflow-hidden opacity-90">
            <div className={prefersReducedMotion ? 'flex justify-center items-center' : 'animate-marquee-slow-reverse items-center'}>
              {(prefersReducedMotion ? [0] : [0, 1]).map((dup) => (
                <div key={dup} className="flex shrink-0 items-center gap-8 sm:gap-14 pr-8 sm:pr-14">
                  {(prefersReducedMotion ? [0, 1] : marqueeItems).map((i) => (
                    <span
                      key={i}
                      className="font-syne font-extrabold text-[17vw] sm:text-[14vw] md:text-[12vw] lg:text-[160px] leading-none tracking-tighter uppercase whitespace-nowrap text-outline-dark"
                    >
                      SHASHANK
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Lower Oversized Ghosted Background Layer */}
          <div className="w-full overflow-hidden">
            <div className={prefersReducedMotion ? 'flex justify-center items-center' : 'animate-marquee items-center'}>
              {(prefersReducedMotion ? [0] : [0, 1]).map((dup) => (
                <div key={dup} className="flex shrink-0 items-center gap-8 sm:gap-14 pr-8 sm:pr-14">
                  {(prefersReducedMotion ? [0, 1] : marqueeItems).map((i) => (
                    <span
                      key={i}
                      className="font-syne font-extrabold text-[18vw] sm:text-[15vw] md:text-[13vw] lg:text-[175px] leading-none tracking-tighter uppercase whitespace-nowrap text-[#C8705D]/[0.09]"
                    >
                      KALWA
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LAYER 1 (Mid-Plane): Interactive 3D Name Marquee */}
        <div
          ref={layer1Ref}
          aria-hidden="true"
          className="absolute left-1/2 bottom-[155px] sm:bottom-[195px] md:bottom-[235px] lg:bottom-[265px] xl:bottom-[295px] flex items-center w-[115vw] pointer-events-none z-10 preserve-3d will-change-transform"
          style={{ transform: 'translateX(-50%) rotateZ(-2.5deg)' }}
        >
          <div className="w-full overflow-hidden py-4">
            <div className={prefersReducedMotion ? 'flex justify-center items-center' : 'animate-marquee items-center'}>
              {(prefersReducedMotion ? [0] : [0, 1]).map((dup) => (
                <div key={dup} className="flex shrink-0 items-center gap-6 sm:gap-10 md:gap-12 pr-6 sm:pr-10 md:pr-12">
                  {(prefersReducedMotion ? [0] : marqueeItems).map((i) => (
                    <div key={i} className="flex items-center gap-4 sm:gap-6 md:gap-8">
                      <span className="font-syne font-extrabold text-[11vw] sm:text-[9vw] md:text-[7.5vw] lg:text-[88px] xl:text-[104px] leading-none tracking-tighter text-3d-terracotta uppercase whitespace-nowrap">
                        SHASHANK
                      </span>
                      <span className="font-syne font-extrabold text-[11vw] sm:text-[9vw] md:text-[7.5vw] lg:text-[88px] xl:text-[104px] leading-none tracking-tighter text-3d-carbon uppercase whitespace-nowrap">
                        KALWA
                      </span>
                      <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#C8705D]/80 shadow-[0_4px_12px_rgba(200,112,93,0.4)] flex-shrink-0" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LAYER 2 (Foreground Plane): Strictly Centered Baseline Portrait with Forward 3D Parallax */}
        <div className="relative z-20 flex items-end justify-center w-full pointer-events-none">
          <img
            ref={portraitRef}
            src="/hero-portrait.webp"
            alt="Shashank Kalwa"
            width={547}
            height={1002}
            fetchpriority="high"
            className="h-[340px] sm:h-[410px] md:h-[520px] lg:h-[580px] xl:h-[640px] max-h-[64vh] md:max-h-[71vh] w-auto object-contain object-bottom drop-shadow-[0_22px_40px_rgba(0,0,0,0.28)] will-change-transform"
          />
        </div>
      </div>

      {/* Bottom Editorial Information Bar */}
      <div className="relative z-30 w-full max-w-7xl mx-auto pt-4 border-t border-black/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#EDE7DF]/80 backdrop-blur-sm">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-lg sm:text-2xl md:text-3xl font-space font-bold tracking-tight text-[#18181B]">
              Full-Stack &amp; AI Systems Engineer
            </h1>
            <span className="text-[10px] sm:text-xs font-mono font-bold bg-[#C8705D]/15 text-[#C8705D] px-2.5 py-0.5 rounded-full border border-[#C8705D]/30 whitespace-nowrap shrink-0">
              FASTAPI + REACT
            </span>
          </div>
          <p className="text-xs sm:text-sm font-sans text-zinc-600 font-normal leading-relaxed">
            Final-year Computer Science student and creator of <strong>VeritasAI</strong>. Building
            practical full-stack AI applications, clean APIs, and scalable web interfaces.
          </p>
        </div>

        {/* CTA Button & Socials */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {[
              { icon: Github, href: 'https://github.com/ShashankKalwa', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/shashank-kalwa/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:shashankkalwa2005@gmail.com', label: 'Email' },
              { icon: Globe, href: '#work', label: 'Work' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('#') ? undefined : '_blank'}
                  rel={item.href.startsWith('#') ? undefined : 'noopener noreferrer'}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-black/15 flex items-center justify-center text-[#18181B] hover:bg-[#18181B] hover:text-white transition-all duration-200"
                  aria-label={item.label}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/resume.pdf"
              download="Shashank_Kalwa_Resume.pdf"
              className="px-4 py-2.5 sm:py-3 rounded-full border border-black/20 bg-white/60 text-[#18181B] font-mono text-[11px] sm:text-xs font-bold tracking-wider uppercase flex items-center gap-1.5 hover:bg-white transition-all duration-200"
            >
              <Download className="w-3.5 h-3.5" />
              RÉSUMÉ
            </a>
            <a
              href="#contact"
              className="group px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#18181B] text-white font-mono text-[11px] sm:text-xs font-bold tracking-wider uppercase flex items-center gap-2 hover:bg-[#C8705D] transition-all duration-200 shadow-[0_10px_25px_rgba(24,24,27,0.2)]"
            >
              LET&apos;S COLLABORATE
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
