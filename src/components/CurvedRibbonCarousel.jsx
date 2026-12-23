import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  Sparkles,
  CheckCircle2,
  Activity,
  Layers,
  ShieldCheck,
  Radio,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Clock,
  LayoutGrid,
  Lock,
} from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';
import SpotlightCard from './reactbits/SpotlightCard';

const PROJECTS = [
  {
    id: 'veritasai',
    title: 'VeritasAI',
    subtitle: 'Retrieval-Augmented Misinformation Verification Platform',
    badge: 'FLAGSHIP CASE STUDY',
    timeline: '2025 – Present • Deployed on Vercel & Render',
    accent: '#22D3EE',
    surfaceGradient: 'from-[#0d3238] via-[#111c24] to-[#12161c]',
    repoUrl: 'https://github.com/ShashankKalwa/VeritasAI',
    demoUrl: 'https://veritas-ai-delta.vercel.app/',
    problem:
      'News articles blend factual claims with opinions and varied source reliability, making manual fact-checking slow and source-count metrics misleading.',
    approach:
      'Engineered a 12-step RAG verification pipeline pairing Gemini claim extraction, a ClaimBuster opinion gate, Tavily and Google Fact Check retrieval, BERT + 60+ regex heuristics, 50+ domain credibility scores, and multilingual-e5-small pgvector clustering.',
    result:
      'Deployed full-stack on Vercel and Render with a 7-label explainable verdict taxonomy, Supabase Realtime WebSocket feeds, 6h–168h scheduled reanalysis, Redis caching/rate limiting, and GitHub Actions CI.',
    tags: [
      'React 19',
      'Vite',
      'FastAPI',
      'Supabase (pgvector + Realtime)',
      'Upstash Redis',
      'Gemini 2.5',
      'Docker',
      'GitHub Actions',
    ],
    metrics: [
      {
        label: 'VERIFICATION PIPELINE',
        value: '12-STEP',
        sub: 'Gemini 2.5 Flash claim extractor, ClaimBuster gate, Tavily & Gemini 2.5 Pro reasoner',
        icon: Activity,
        accent: '#22D3EE',
      },
      {
        label: 'VERDICT TAXONOMY',
        value: '7-LABEL',
        sub: 'Explainable classification backed by a 50+ domain source-credibility database',
        icon: Layers,
        accent: '#C8705D',
      },
      {
        label: 'DETECTION SIGNALS',
        value: '60+ REGEX',
        sub: 'Manipulation-detection heuristics combined with BERT linguistic signals & pgvector',
        icon: ShieldCheck,
        accent: '#7C5CFF',
      },
      {
        label: 'REALTIME & CI/CD',
        value: '6h–168h',
        sub: 'APScheduler reanalysis, Supabase Realtime WebSockets, Redis & GitHub Actions CI',
        icon: Radio,
        accent: '#10B981',
      },
    ],
  },
  {
    id: 'tradex',
    title: 'TradeX',
    subtitle: 'Ledger-Derived Virtual Stock Trading Simulator',
    badge: 'FULL-STACK CASE STUDY',
    timeline: 'Virtual Funds Only • Full-Stack Trading Engine',
    accent: '#C8705D',
    surfaceGradient: 'from-[#2f1d18] via-[#1c1617] to-[#12161c]',
    repoUrl: 'https://github.com/ShashankKalwa/TradeX',
    demoUrl: '',
    problem:
      'Trading simulators often store balances and P&L statically alongside orders, making holdings and cost basis hard to reconcile when market, limit, or stop orders execute.',
    approach:
      'Built a Node.js, Express, and MongoDB trading engine where cash, weighted-average cost basis, holdings, and realized P&L are derived strictly from an append-only transaction ledger, paired with an 8s node-cron order sweep, Finnhub quotes, bcrypt + HttpOnly cookies, AES-256-CBC email encryption, and Nodemailer verification.',
    result:
      'Shipped a 9-surface React 18 + Redux Toolkit trading desk (Blotter, Markets, Portfolio, Orders, Ledger, Watchlist, Leaderboard) with live ticker quotations and stamped perforated order tickets.',
    tags: [
      'React 18',
      'Vite',
      'Redux Toolkit',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Finnhub API',
      'Nodemailer',
      'node-cron',
    ],
    metrics: [
      {
        label: 'LEDGER ARCHITECTURE',
        value: 'APPEND-ONLY',
        sub: 'deriveCash, deriveHoldings & deriveRealized recompute balances line by line from transactions',
        icon: BookOpen,
        accent: '#C8705D',
      },
      {
        label: 'TRADING DESK UI',
        value: '9 SURFACES',
        sub: 'Blotter, Markets, Portfolio, Orders, Ledger, Watchlist & Leaderboard built in React 18 + Redux Toolkit',
        icon: LayoutGrid,
        accent: '#22D3EE',
      },
      {
        label: 'ORDER SCHEDULER',
        value: '8s SWEEP',
        sub: 'Automated node-cron sweep for limit and stop orders alongside Finnhub & Yahoo Finance quotes',
        icon: Clock,
        accent: '#10B981',
      },
      {
        label: 'SECURITY POSTURE',
        value: 'AES-256-CBC',
        sub: 'bcrypt auth, HttpOnly cookie sessions, encrypted email PII, IP log hashing & email verification',
        icon: Lock,
        accent: '#7C5CFF',
      },
    ],
  },
];

export default function CurvedRibbonCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultiple = PROJECTS.length > 1;
  const activeProject = PROJECTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  return (
    <section
      id="work"
      className="relative w-full bg-[#141416] text-white pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-8 md:px-12 overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="w-full h-full bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-8">
        {/* Header & Project Switcher */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-zinc-800 pb-5 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
              <DecryptedText
                text="02 / Projects"
                animateOn="view"
                sequential
                speed={35}
                maxIterations={10}
              />
            </div>
            <h2 className="text-3xl sm:text-5xl font-space font-bold uppercase tracking-tight">
              Flagship Work
            </h2>
          </div>

          {hasMultiple ? (
            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-between md:justify-end">
              <div
                className="flex items-center gap-1.5 p-1 rounded-full bg-zinc-900/90 border border-zinc-800"
                role="group"
                aria-label="Select featured project"
              >
                {PROJECTS.map((project, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors motion-reduce:transition-none ${
                        isSelected
                          ? 'bg-white text-black font-bold shadow-sm'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}. {project.title}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-zinc-400 tabular-nums" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-full border border-zinc-700 bg-zinc-900/90 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#22D3EE] transition-colors motion-reduce:transition-none"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-full border border-zinc-700 bg-zinc-900/90 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#22D3EE] transition-colors motion-reduce:transition-none"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="font-mono text-xs text-zinc-400">
              PRODUCTION CASE STUDY
            </div>
          )}
        </div>

        {/* Active Project Case-Study Card */}
        <article
          className={`w-full rounded-3xl p-6 sm:p-8 md:p-10 bg-gradient-to-br ${activeProject.surfaceGradient} border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl flex flex-col gap-6`}
        >
          {/* Card Top */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <span
              className="text-[11px] font-mono font-bold px-3 py-1 rounded-full border"
              style={{
                color: activeProject.accent,
                borderColor: `${activeProject.accent}66`,
                backgroundColor: `${activeProject.accent}24`,
              }}
            >
              {activeProject.badge}
            </span>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span>{activeProject.timeline}</span>
            </div>
          </div>

          {/* Title & Subtitle */}
          <div>
            <h3 className="text-2xl sm:text-4xl font-space font-bold text-white tracking-tight mb-1.5">
              {activeProject.title}
            </h3>
            <p className="text-xs sm:text-sm font-mono" style={{ color: activeProject.accent }}>
              {activeProject.subtitle}
            </p>
          </div>

          {/* Case Study Breakdown: Problem, Approach, Result */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-black/35 border border-white/10 flex flex-col gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8705D]">
                01 / Problem
              </span>
              <p className="text-zinc-300 font-sans text-xs sm:text-sm leading-relaxed">
                {activeProject.problem}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-black/35 border border-white/10 flex flex-col gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
                02 / Approach
              </span>
              <p className="text-zinc-300 font-sans text-xs sm:text-sm leading-relaxed">
                {activeProject.approach}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-black/35 border border-white/10 flex flex-col gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                03 / Result
              </span>
              <p className="text-zinc-300 font-sans text-xs sm:text-sm leading-relaxed">
                {activeProject.result}
              </p>
            </div>
          </div>

          {/* Stack */}
          <div>
            <div className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider mb-2.5">
              04 / Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {activeProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
            <a
              href={activeProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full font-mono text-xs font-bold border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-all flex items-center gap-2"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              GITHUB REPO
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            {activeProject.demoUrl && (
              <a
                href={activeProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full font-mono text-xs font-bold bg-[#22D3EE] text-black hover:bg-white transition-all flex items-center gap-2"
              >
                LIVE DEMO
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </article>

        {/* Project-Specific Architecture Telemetry */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {activeProject.metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <SpotlightCard
                key={`${activeProject.id}-${metric.label}`}
                theme="dark"
                spotlightColor={metric.accent}
                intensity={0.24}
                borderGlow={0.8}
                spotlightSize={210}
                className="!p-5 sm:!p-6 !rounded-3xl border border-zinc-800/80 transition-colors duration-300 flex flex-col justify-between gap-4"
                style={{
                  '--spotlight-card-surface': 'rgba(24, 24, 27, 0.8)',
                  '--spotlight-card-shadow': '0 15px 30px rgba(0, 0, 0, 0.4)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
                    {metric.label}
                  </span>
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: metric.accent }} aria-hidden="true" />
                </div>

                <div
                  className="text-3xl sm:text-4xl font-space font-bold tracking-tight"
                  style={{ color: metric.accent }}
                >
                  {metric.value}
                </div>

                <p className="text-zinc-400 font-sans text-xs leading-relaxed border-t border-zinc-800/80 pt-3">
                  {metric.sub}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
