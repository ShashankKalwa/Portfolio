import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Sparkles, CheckCircle2, Clock } from 'lucide-react';

export default function CurvedRibbonCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Add new projects to this array as you build them
  const projects = [
    {
      id: 'veritas-ai',
      title: 'VeritasAI',
      subtitle: 'Retrieval-Augmented Misinformation Verification Platform',
      description:
        'Full-stack deployed web app that extracts checkable claims from news articles, retrieves real-time evidence via a 12-step RAG pipeline, and returns explainable verdicts across a 7-label taxonomy with semantic claim clustering and live WebSocket feeds.',
      tags: ['React 19', 'FastAPI', 'Supabase pgvector', 'Redis', 'Gemini 2.5', 'Docker'],
      highlight: 'Deployed on Vercel & Render • 2025 – Present',
      accent: '#22D3EE',
      badge: 'FLAGSHIP PROJECT',
      repo: 'https://github.com/ShashankKalwa',
      gradient: 'from-[#0d3238] to-[#121c24]',
      isPlaceholder: false,
    },
    {
      id: 'upcoming-2',
      title: 'Next Project Slot',
      subtitle: 'Backend & Distributed Systems',
      description:
        'Space reserved for upcoming full-stack and backend systems work currently in development. Designed to showcase clean REST APIs, database engineering, and automated test pipelines.',
      tags: ['Python', 'Java', 'PostgreSQL', 'Docker'],
      highlight: 'In Development • Slot 02',
      accent: '#7C5CFF',
      badge: 'COMING SOON',
      repo: 'https://github.com/ShashankKalwa',
      gradient: 'from-[#22173f] to-[#161424]',
      isPlaceholder: true,
    },
    {
      id: 'upcoming-3',
      title: 'AI & Developer Tooling',
      subtitle: 'Applied Machine Learning & Web UI',
      description:
        'Space reserved for an upcoming AI tooling project focused on retrieval pipelines, structured evaluations, and responsive frontend experiences.',
      tags: ['FastAPI', 'React', 'LLM Pipelines', 'CI/CD'],
      highlight: 'Planned • Slot 03',
      accent: '#C8705D',
      badge: 'COMING SOON',
      repo: 'https://github.com/ShashankKalwa',
      gradient: 'from-[#381a14] to-[#1e1514]',
      isPlaceholder: true,
    },
  ];

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay, projects.length]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) handleNext();
    if (touchStartX.current - touchEndX.current < -50) handlePrev();
  };

  return (
    <section
      id="work"
      className="relative w-full bg-[#141416] text-white pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-8 md:px-12 overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="w-full h-full bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-8">
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-zinc-800 pb-5 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>02 / Projects</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-space font-bold uppercase tracking-tight">
              Flagship Work
            </h2>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-zinc-700 bg-zinc-900/80 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#22D3EE] transition-all"
              aria-label="Previous Project"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="font-mono text-xs text-zinc-400 px-1.5">
              <span className="text-white font-bold">{activeIndex + 1}</span> / {projects.length}
            </div>
            <button
              onClick={handleNext}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-zinc-700 bg-zinc-900/80 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#22D3EE] transition-all"
              aria-label="Next Project"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive 3D Curved Ribbon Stage (Fits cleanly within viewport) */}
        <div
          className="relative w-full h-[430px] sm:h-[390px] perspective-2000 flex items-center justify-center overflow-visible select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {projects.map((proj, idx) => {
            let offset = idx - activeIndex;
            if (offset < -1) offset += projects.length;
            if (offset > 1 && projects.length > 2) {
              if (idx === 0 && activeIndex === projects.length - 1) offset = 1;
            }
            if (idx === projects.length - 1 && activeIndex === 0) offset = -1;

            const isCurrent = offset === 0;
            const isHidden = Math.abs(offset) > 1;
            if (isHidden) return null;

            const rotateY = offset * 24;
            const translateX = offset * 260;
            const translateZ = isCurrent ? 40 : -150;
            const scale = isCurrent ? 1 : 0.86;
            const opacity = isCurrent ? 1 : 0.4;

            return (
              <div
                key={proj.id}
                onClick={() => {
                  if (!isCurrent) setActiveIndex(idx);
                }}
                className={`absolute w-full max-w-2xl rounded-3xl p-5 sm:p-7 bg-gradient-to-br ${proj.gradient} border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl transition-all duration-500 ease-out ${
                  isCurrent ? 'z-30 pointer-events-auto' : 'z-10 hover:opacity-70'
                }`}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                }}
              >
                {/* Card Top */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                  <span
                    className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
                    style={{
                      color: proj.accent,
                      borderColor: `${proj.accent}40`,
                      backgroundColor: `${proj.accent}15`,
                    }}
                  >
                    {proj.badge}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">
                    0{idx + 1} / 0{projects.length}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl sm:text-3xl font-space font-bold text-white tracking-tight mb-1">
                  {proj.title}
                </h3>
                <p className="text-xs sm:text-sm font-mono mb-3" style={{ color: proj.accent }}>
                  {proj.subtitle}
                </p>

                {/* Description */}
                <p className="text-zinc-300 font-sans text-xs sm:text-sm leading-relaxed mb-5 line-clamp-4 sm:line-clamp-none">
                  {proj.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] sm:text-[11px] font-mono px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer Row */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-3.5 border-t border-white/10 gap-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                    {proj.isPlaceholder ? (
                      <Clock className="w-4 h-4 flex-shrink-0 text-zinc-400" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                    )}
                    <span>{proj.highlight}</span>
                  </div>

                  {!proj.isPlaceholder && (
                    <a
                      href={proj.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full font-mono text-xs font-bold bg-white text-black hover:bg-[#22D3EE] transition-all flex items-center gap-1.5"
                    >
                      <Github className="w-3.5 h-3.5" />
                      GITHUB
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dot Indicators */}
        <div className="flex items-center justify-center gap-2">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setIsAutoPlay(false);
                setActiveIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-8 bg-[#22D3EE]' : 'w-2.5 bg-zinc-700 hover:bg-zinc-500'
              }`}
              aria-label={`Project ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
