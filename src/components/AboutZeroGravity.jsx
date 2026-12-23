import React, { useState, useRef } from 'react';
import { Cpu, Zap, Shield, Terminal, GraduationCap } from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';

export default function AboutZeroGravity() {
  const imageContainerRef = useRef(null);
  const [flashlight, setFlashlight] = useState({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e) => {
    if (!imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setFlashlight({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setFlashlight((prev) => ({ ...prev, active: false }));
  };

  const handleTouchMove = (e) => {
    if (!imageContainerRef.current || !e.touches[0]) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;
    setFlashlight({ x, y, active: true });
  };

  return (
    <section
      id="about"
      className="relative w-full min-h-screen bg-[#1A1A1A] text-white py-20 sm:py-24 px-4 sm:px-8 md:px-12 overflow-hidden flex flex-col justify-center items-center"
    >
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute w-[600px] h-[600px] -top-40 -left-40 rounded-full bg-gradient-to-tr from-[#22D3EE]/20 to-transparent blur-[120px]" />
        <div className="absolute w-[600px] h-[600px] -bottom-40 -right-40 rounded-full bg-gradient-to-bl from-[#7C5CFF]/20 to-transparent blur-[120px]" />
        <div className="w-full h-full bg-[linear-gradient(to_right,#333333_1px,transparent_1px),linear-gradient(to_bottom,#333333_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      </div>

      {/* Giant 3D Spatial Watermark */}
      <div className="absolute inset-0 flex flex-col justify-between items-center pointer-events-none select-none z-0 overflow-hidden py-10">
        <div className="font-syne font-extrabold text-[22vw] leading-none text-white/[0.04] tracking-tighter uppercase">
          ABOUT
        </div>
        <div className="font-syne font-extrabold text-[26vw] leading-none text-white/[0.04] tracking-tighter uppercase">
          ME
        </div>
      </div>

      {/* Interactive Stage: Vertically Centered Portrait + About Me Header above Engineering Bio */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-6 lg:gap-y-6 items-center">
        {/* Header (Mobile: top | Desktop: right column above Engineering Background) */}
        <div className="lg:col-start-6 lg:col-span-7 lg:row-start-1 flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-zinc-800 pb-5 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <DecryptedText
                text="01 / Identity"
                animateOn="view"
                sequential
                speed={35}
                maxIterations={10}
              />
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-space font-bold tracking-tight uppercase">
              About Me
            </h2>
          </div>
          <div className="text-left sm:text-right font-mono text-xs text-zinc-400">
            <div>KOLHAPUR, MAHARASHTRA</div>
            <div className="text-[#C8705D]">FULL-STACK &amp; AI ENGINEERING</div>
          </div>
        </div>

        {/* Left Column: Vertically Centered Flashlight Sticker Portrait */}
        <div className="lg:col-start-1 lg:col-span-5 lg:row-start-1 lg:row-span-2 flex flex-col items-center justify-center self-center">
          <div
            ref={imageContainerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseLeave}
            className="relative group w-full max-w-[350px] sm:max-w-[410px] lg:max-w-[440px] rounded-3xl p-4 bg-gradient-to-b from-white/[0.07] to-transparent border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-sm"
          >
            <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider text-center mb-2">
              Hover portrait to reveal color
            </div>

            {/* Base Monochrome Layer */}
            <div className="relative w-full flex items-center justify-center">
              <img
                src="/about-portrait-sticker.webp"
                alt="Shashank Kalwa"
                width={1024}
                height={1536}
                decoding="async"
                className="w-full h-auto object-contain filter grayscale contrast-125 brightness-95 select-none transition-all duration-300"
              />

              {/* Full Color Flashlight Mask Layer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-150"
                style={{
                  opacity: flashlight.active ? 1 : 0,
                  WebkitMaskImage: flashlight.active
                    ? `radial-gradient(circle 155px at ${flashlight.x - 16}px ${flashlight.y - 40}px, black 40%, transparent 100%)`
                    : 'none',
                  maskImage: flashlight.active
                    ? `radial-gradient(circle 155px at ${flashlight.x - 16}px ${flashlight.y - 40}px, black 40%, transparent 100%)`
                    : 'none',
                }}
              >
                <img
                  src="/about-portrait-sticker.webp"
                  alt=""
                  width={1024}
                  height={1536}
                  decoding="async"
                  className="w-full h-auto object-contain select-none filter contrast-105 saturate-125"
                />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="text-white font-semibold">Shashank Kalwa</span>
              <span className="text-[#22D3EE]">B.Tech CSE</span>
            </div>
          </div>
        </div>

        {/* Right Column: Engineering Bio */}
        <div className="lg:col-start-6 lg:col-span-7 lg:row-start-2 flex flex-col gap-6 self-start">
          <div className="bg-[#242428]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C8705D]/20 border border-[#C8705D]/40 flex items-center justify-center text-[#C8705D] flex-shrink-0">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-space font-bold">
                  Engineering Background
                </h3>
                <p className="text-xs font-mono text-zinc-400">
                  Full-Stack Systems &amp; Applied AI
                </p>
              </div>
            </div>

            <p className="text-zinc-300 font-sans text-sm sm:text-base leading-relaxed">
              I am <strong>Shashank Laxman Kalwa</strong>, a final-year Computer Science Engineering
              student who built and deployed <strong>VeritasAI</strong> using React, FastAPI, and
              Supabase. I have a strong foundation in Core Java, Data Structures &amp; Algorithms,
              and Object-Oriented Programming, and use agentic AI coding tools to ship faster while
              maintaining quality through CI/CD, testing, and clean architecture.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col gap-2 hover:border-[#22D3EE]/50 transition-all">
                <Cpu className="w-5 h-5 text-[#22D3EE]" />
                <div className="text-sm font-space font-bold">FastAPI &amp; RAG</div>
                <div className="text-xs text-zinc-400">Gemini 2.5, Tavily, pgvector &amp; HuggingFace</div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col gap-2 hover:border-[#7C5CFF]/50 transition-all">
                <Zap className="w-5 h-5 text-[#7C5CFF]" />
                <div className="text-sm font-space font-bold">Real-Time &amp; Cache</div>
                <div className="text-xs text-zinc-400">Supabase Realtime, Upstash Redis, APScheduler</div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col gap-2 hover:border-[#C8705D]/50 transition-all">
                <Shield className="w-5 h-5 text-[#C8705D]" />
                <div className="text-sm font-space font-bold">Testing &amp; CI/CD</div>
                <div className="text-xs text-zinc-400">Docker, GitHub Actions, Pytest &amp; ESLint</div>
              </div>
            </div>

            {/* Education Footer */}
            <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono gap-2">
              <div className="flex items-center gap-2 text-zinc-300">
                <GraduationCap className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>B.Tech CSE — Dr. D.Y. Patil College of Engg, Kolhapur</span>
              </div>
              <span className="text-[#22D3EE] font-semibold">Available for Roles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
