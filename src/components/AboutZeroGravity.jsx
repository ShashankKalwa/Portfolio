import React from 'react';
import { Terminal, GraduationCap } from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';
import useFlashlight from '../hooks/useFlashlight';

const TECH_GROUPS = [
  {
    label: 'Backend & Languages',
    accent: '#22D3EE',
    items: ['Python', 'FastAPI', 'Java', 'C / C++', 'Node.js', 'Express'],
  },
  {
    label: 'AI & ML Systems',
    accent: '#C8705D',
    items: ['PyTorch', 'Gemini 2.5', 'HuggingFace', 'RAG Pipelines', 'pgvector', 'ONNX / TFLite'],
  },
  {
    label: 'Frontend & State',
    accent: '#7C5CFF',
    items: ['React', 'Redux Toolkit', 'Vite', 'Tailwind CSS'],
  },
  {
    label: 'Data & DevOps',
    accent: '#10B981',
    items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Redis', 'Docker', 'GitHub Actions'],
  },
];

export default function AboutZeroGravity() {
  const { containerRef, overlayRef } = useFlashlight();

  return (
    <section
      id="about"
      className="relative w-full min-h-screen bg-[#1A1A1A] text-white border-t border-white/10 py-20 sm:py-24 px-4 sm:px-8 md:px-12 overflow-hidden flex flex-col justify-center items-center"
    >
      {/* Subtle Ambient Background (gradient glows instead of expensive blur filters) */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="absolute w-[600px] h-[600px] -top-40 -left-40 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.28)_0%,transparent_70%)]" />
        <div className="absolute w-[600px] h-[600px] -bottom-40 -right-40 rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.28)_0%,transparent_70%)]" />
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
                text="02 / Identity"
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
            ref={containerRef}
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
                className="w-full h-auto object-contain filter grayscale contrast-125 brightness-95 select-none"
              />

              {/* Full Color Flashlight Mask Layer */}
              <div
                ref={overlayRef}
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 transition-opacity duration-150"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(circle 155px at var(--fx, -999px) var(--fy, -999px), black 40%, transparent 100%)',
                  maskImage:
                    'radial-gradient(circle 155px at var(--fx, -999px) var(--fy, -999px), black 40%, transparent 100%)',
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

            {/* Grouped Tech Stack */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {TECH_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="p-3.5 sm:p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex flex-col gap-2"
                >
                  <div
                    className="text-[11px] font-mono font-bold uppercase tracking-wider"
                    style={{ color: group.accent }}
                  >
                    {group.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-black/40 border border-white/10 text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 flex items-center gap-2.5 text-xs font-mono text-zinc-300">
              <GraduationCap className="w-4 h-4 text-emerald-400 flex-shrink-0" aria-hidden="true" />
              <span>
                B.Tech CSE (08/2025 – Pursuing) — Dr. D.Y. Patil Pratisthan&apos;s College of Engineering, Kolhapur &middot; Diploma in IT, GP Solapur (2021–2024)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
