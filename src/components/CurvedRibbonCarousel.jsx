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
  BookOpen,
  Clock,
  LayoutGrid,
  Lock,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Cpu,
  Gauge,
} from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';
import SpotlightCard from './reactbits/SpotlightCard';
import useFlashlight from '../hooks/useFlashlight';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

const PROJECTS = [
  {
    id: 'veritasai',
    title: 'VeritasAI',
    subtitle: 'Retrieval-Augmented Misinformation Verification Platform',
    badge: 'FLAGSHIP CASE STUDY',
    timeline: '2025 – Present • Vercel & Render',
    accent: '#22D3EE',
    surfaceGradient: 'from-[#0d3238] via-[#111c24] to-[#12161c]',
    repoUrl: 'https://github.com/ShashankKalwa/VeritasAI',
    demoUrl: 'https://veritas-ai-delta.vercel.app/',
    summary: {
      what: 'Full-stack RAG platform that verifies checkable news claims.',
      how: '12-step pipeline with Gemini 2.5, ClaimBuster, Tavily & pgvector.',
      result: 'Deployed on Vercel & Render with 7-label verdicts & Realtime feeds.',
    },
    architecture: {
      title: '12-Step Verification Pipeline',
      steps: [
        { step: '01', name: 'Claim Extract', detail: 'Gemini 2.5 Flash + ClaimBuster gate' },
        { step: '02', name: 'Live Evidence', detail: 'Tavily + Google Fact Check + pgvector' },
        { step: '03', name: 'Ensemble Score', detail: 'BERT + 60+ regex + 50+ domains' },
        { step: '04', name: 'Verdict Output', detail: '7-label verdict + Supabase Realtime' },
      ],
    },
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
    timeline: 'Virtual Funds Only • Client + Server',
    accent: '#C8705D',
    surfaceGradient: 'from-[#2f1d18] via-[#1c1617] to-[#12161c]',
    repoUrl: 'https://github.com/ShashankKalwa/TradeX',
    demoUrl: 'https://trade-x-ten-plum.vercel.app/',
    summary: {
      what: 'Ledger-derived virtual stock trading simulator (virtual funds only).',
      how: 'Append-only MongoDB ledger derives cash, cost basis & P&L with an 8s sweep.',
      result: '9-surface React + Redux trading desk with stamped order tickets & Finnhub quotes.',
    },
    architecture: {
      title: 'Ledger-Derived Execution Flow',
      steps: [
        { step: '01', name: 'Order Ticket', detail: 'React 18 + Redux Toolkit (9 surfaces)' },
        { step: '02', name: '8s Order Sweep', detail: 'node-cron + Finnhub live quotes' },
        { step: '03', name: 'Ledger Write', detail: 'Append-only MongoDB transaction log' },
        { step: '04', name: 'Derived Book', detail: 'deriveCash · Holdings · Realized P&L' },
      ],
    },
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
  {
    id: 'plantdoctor-ai',
    title: 'PlantDoctor AI',
    subtitle: 'EfficientNetV2-S Plant Disease Detection & FastAPI API',
    badge: 'COMPUTER VISION + API',
    timeline: '54,306 Images • Hugging Face Spaces',
    accent: '#10B981',
    surfaceGradient: 'from-[#0d2d23] via-[#101e1c] to-[#12161c]',
    repoUrl: 'https://github.com/ShashankKalwa/Plant-Disease-Detection-AI-Model',
    demoUrl: 'https://huggingface.co/spaces/ShashankKalwa/PlantDoctor_AI-Disease_Detection_API',
    summary: {
      what: 'AI plant disease classifier & FastAPI API covering 38 classes across 14 crops.',
      how: 'Two-phase PyTorch EfficientNetV2-S training on 54,306 images with ONNX & TFLite export.',
      result: '99.78% accuracy with disease cure/prevention lookup, live on Hugging Face Spaces.',
    },
    architecture: {
      title: 'Vision Inference & Edge Pipeline',
      steps: [
        { step: '01', name: 'Leaf Image API', detail: 'FastAPI /predict & /predict/batch' },
        { step: '02', name: 'EfficientNetV2-S', detail: 'PyTorch 2-phase fine-tune + GELU head' },
        { step: '03', name: 'Disease DB', detail: 'CSV knowledge base + fuzzy matching' },
        { step: '04', name: 'Cloud & Edge', detail: 'HF Spaces · Docker · ONNX · TFLite INT8' },
      ],
    },
    problem:
      'Crop leaf diseases require fast, accessible classification backed by clear treatment guidance without heavy cloud hardware dependencies.',
    approach:
      'Trained EfficientNetV2-S in PyTorch using two-phase fine-tuning (5-epoch head warm-up + 30-epoch full fine-tuning with CosineAnnealingLR) on 54,306 PlantVillage images across 38 classes, paired with a FastAPI REST API, Pydantic v2 schemas, fuzzy CSV disease lookup, and ONNX / TFLite FP32 & INT8 edge exports.',
    result:
      'Achieved 99.78% accuracy with < 300ms CPU target inference, top-5 confidence predictions with cure and prevention steps, Docker deployment, and a live API hosted on Hugging Face Spaces.',
    tags: [
      'Python 3.9+',
      'PyTorch',
      'EfficientNetV2-S',
      'FastAPI',
      'Pydantic v2',
      'ONNX',
      'TFLite (FP32 & INT8)',
      'Docker',
      'Hugging Face Spaces',
    ],
    metrics: [
      {
        label: 'MODEL ACCURACY',
        value: '99.78%',
        sub: 'EfficientNetV2-S fine-tuned across 54,306 PlantVillage leaf images',
        icon: Sparkles,
        accent: '#10B981',
      },
      {
        label: 'DISEASE COVERAGE',
        value: '38 CLASSES',
        sub: 'Multi-crop detection spanning 14 plant species with top-5 confidence breakdown',
        icon: Layers,
        accent: '#22D3EE',
      },
      {
        label: 'INFERENCE TARGET',
        value: '<300ms CPU',
        sub: 'FastAPI REST API (/predict, /predict/batch, /diseases) with CSV cure & prevention DB',
        icon: Gauge,
        accent: '#C8705D',
      },
      {
        label: 'MOBILE & EDGE EXPORT',
        value: 'ONNX + TFLITE',
        sub: 'Automated export pipeline to ONNX and FP32 / INT8 quantized TFLite models',
        icon: Cpu,
        accent: '#7C5CFF',
      },
    ],
  },
];

function ArchitectureDiagramContent({ architecture, accent, monochrome }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span
          className="text-[10px] font-mono font-bold uppercase tracking-wider"
          style={monochrome ? { color: '#71717A' } : { color: accent }}
        >
          Architecture // {architecture.title}
        </span>
        <svg
          width="52"
          height="12"
          viewBox="0 0 52 12"
          fill="none"
          aria-hidden="true"
          className="flex-shrink-0"
        >
          <circle cx="4" cy="6" r="2.5" stroke={monochrome ? '#71717A' : accent} strokeWidth="1.5" />
          <path
            d="M8 6H22M20 3L23 6L20 9"
            stroke={monochrome ? '#52525B' : accent}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="6" r="2.5" stroke={monochrome ? '#71717A' : accent} strokeWidth="1.5" />
          <path
            d="M33 6H47M45 3L48 6L45 9"
            stroke={monochrome ? '#52525B' : accent}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
        {architecture.steps.map((node, idx) => (
          <div
            key={node.step}
            className="rounded-xl p-2.5 border flex items-start gap-2.5"
            style={
              monochrome
                ? {
                    borderColor: 'rgba(255,255,255,0.08)',
                    backgroundColor: 'rgba(9,9,11,0.55)',
                  }
                : {
                    borderColor: `${accent}4D`,
                    backgroundColor: 'rgba(9,9,11,0.88)',
                  }
            }
          >
            <span
              className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0"
              style={
                monochrome
                  ? {
                      color: '#71717A',
                      borderColor: 'rgba(255,255,255,0.1)',
                    }
                  : {
                      color: accent,
                      borderColor: `${accent}55`,
                      backgroundColor: `${accent}18`,
                    }
              }
            >
              {node.step}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span
                  className={`text-xs font-space font-bold truncate ${
                    monochrome ? 'text-zinc-500' : 'text-white'
                  }`}
                >
                  {node.name}
                </span>
                {idx < architecture.steps.length - 1 && (
                  <svg
                    width="12"
                    height="10"
                    viewBox="0 0 12 10"
                    fill="none"
                    aria-hidden="true"
                    className="flex-shrink-0"
                  >
                    <path
                      d="M1 5H10M7.5 2L10.5 5L7.5 8"
                      stroke={monochrome ? '#52525B' : accent}
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <div
                className={`text-[11px] font-mono leading-snug ${
                  monochrome ? 'text-zinc-600' : 'text-zinc-300'
                }`}
              >
                {node.detail}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, isExpanded, onToggleCaseStudy, prefersReducedMotion }) {
  const [showArchitecture, setShowArchitecture] = useState(false);
  const { containerRef, overlayRef } = useFlashlight({
    disabled: prefersReducedMotion || showArchitecture,
  });

  const isArchitectureRevealed = showArchitecture;

  return (
    <article
      className={`w-full rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${project.surfaceGradient} border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl flex flex-col justify-between gap-5`}
    >
      <div className="flex flex-col gap-4">
        {/* Card Top */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
          <span
            className="text-[11px] font-mono font-bold px-3 py-1 rounded-full border"
            style={{
              color: project.accent,
              borderColor: `${project.accent}66`,
              backgroundColor: `${project.accent}24`,
            }}
          >
            {project.badge}
          </span>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            <span>{project.timeline}</span>
          </div>
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-space font-bold text-white tracking-tight mb-1">
            {project.title}
          </h3>
          <p className="text-xs font-mono" style={{ color: project.accent }}>
            {project.subtitle}
          </p>
        </div>

        {/* Three Short Summary Lines */}
        <dl className="flex flex-col gap-2 text-xs sm:text-sm font-sans text-zinc-200 border-l-2 border-white/15 pl-3.5">
          <div className="flex flex-col sm:flex-row sm:gap-2">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 shrink-0 sm:w-24 pt-0.5">
              What it is
            </dt>
            <dd>{project.summary.what}</dd>
          </div>
          <div className="flex flex-col sm:flex-row sm:gap-2">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 shrink-0 sm:w-24 pt-0.5">
              How it works
            </dt>
            <dd>{project.summary.how}</dd>
          </div>
          <div className="flex flex-col sm:flex-row sm:gap-2">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 shrink-0 sm:w-24 pt-0.5">
              Result
            </dt>
            <dd>{project.summary.result}</dd>
          </div>
        </dl>

        {/* Flashlight Architecture Stage beneath summary (matches About portrait flashlight) */}
        <div
          id={`architecture-${project.id}`}
          ref={containerRef}
          className="relative rounded-2xl border border-white/10 bg-black/50 p-3.5 sm:p-4 overflow-hidden select-none"
        >
          <div
            className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-2.5 flex items-center justify-between gap-2"
            aria-hidden="true"
          >
            <span>
              {isArchitectureRevealed
                ? 'Architecture view locked'
                : prefersReducedMotion
                  ? 'Use "Show architecture" to view'
                  : 'Hover stage to reveal architecture'}
            </span>
          </div>

          <div className="relative">
            {/* Base Monochrome Blueprint Layer */}
            <div className="filter grayscale contrast-110">
              <ArchitectureDiagramContent
                architecture={project.architecture}
                accent={project.accent}
                monochrome={true}
              />
            </div>

            {/* Full-Color Illuminated Overlay Layer */}
            <div
              ref={overlayRef}
              aria-hidden={!isArchitectureRevealed}
              className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-150 motion-reduce:transition-none"
              style={{
                opacity: isArchitectureRevealed ? 1 : undefined,
                WebkitMaskImage: isArchitectureRevealed
                  ? 'none'
                  : 'radial-gradient(circle 155px at var(--fx, -999px) var(--fy, -999px), black 40%, transparent 100%)',
                maskImage: isArchitectureRevealed
                  ? 'none'
                  : 'radial-gradient(circle 155px at var(--fx, -999px) var(--fy, -999px), black 40%, transparent 100%)',
              }}
            >
              <ArchitectureDiagramContent
                architecture={project.architecture}
                accent={project.accent}
                monochrome={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Links, Architecture Toggle & Case Study Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full font-mono text-xs font-bold border border-white/20 bg-white/5 text-white hover:bg-white/15 transition-colors flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            REPO
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-full font-mono text-xs font-bold bg-[#22D3EE] text-black hover:bg-white transition-colors flex items-center gap-1.5"
            >
              DEMO
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={isArchitectureRevealed}
            aria-controls={`architecture-${project.id}`}
            onClick={() => setShowArchitecture((prev) => !prev)}
            className={`px-3.5 py-2 rounded-full font-mono text-xs font-semibold border transition-colors motion-reduce:transition-none flex items-center gap-1.5 ${
              isArchitectureRevealed
                ? 'bg-[#22D3EE]/20 text-[#22D3EE] border-[#22D3EE]/50'
                : 'border-white/20 text-zinc-200 hover:border-white/45 hover:text-white'
            }`}
          >
            {isArchitectureRevealed ? (
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isArchitectureRevealed ? 'Hide architecture' : 'Show architecture'}</span>
          </button>

          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={`case-study-${project.id}`}
            onClick={() => onToggleCaseStudy(project.id)}
            className={`px-3.5 py-2 rounded-full font-mono text-xs font-semibold border transition-colors motion-reduce:transition-none flex items-center gap-1.5 ${
              isExpanded
                ? 'bg-white text-black border-white'
                : 'border-white/20 text-zinc-200 hover:border-white/45 hover:text-white'
            }`}
          >
            <span>{isExpanded ? 'Hide case study' : 'Read case study'}</span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function CurvedRibbonCarousel() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [openCaseStudyId, setOpenCaseStudyId] = useState(null);
  const expandedProject = PROJECTS.find((p) => p.id === openCaseStudyId) || null;

  const toggleCaseStudy = (id) => {
    setOpenCaseStudyId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="work"
      className="relative w-full bg-[#141416] text-white pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-8 md:px-12 overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="w-full h-full bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-zinc-800 pb-5 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
              <DecryptedText
                text="01 / Projects"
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

          <div className="font-mono text-xs text-zinc-400">
            0{PROJECTS.length} PRODUCTION BUILDS
          </div>
        </div>

        {/* Concise Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isExpanded={openCaseStudyId === project.id}
              onToggleCaseStudy={toggleCaseStudy}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Expanded Case Study Drawer (Problem, Approach, Result, Tags, Telemetry) */}
        {expandedProject && (
          <div
            id={`case-study-${expandedProject.id}`}
            role="region"
            aria-label={`${expandedProject.title} full case study`}
            className="flex flex-col gap-6 pt-2"
          >
            <div className="w-full rounded-3xl p-6 sm:p-8 bg-zinc-950/80 border border-white/15 flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Case Study Details
                  </span>
                  <h4 className="text-xl sm:text-2xl font-space font-bold text-white">
                    {expandedProject.title} — Architecture &amp; Outcomes
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenCaseStudyId(null)}
                  className="px-3.5 py-1.5 rounded-full font-mono text-xs border border-white/20 text-zinc-300 hover:text-white hover:border-white/45 transition-colors motion-reduce:transition-none"
                >
                  Close
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 flex flex-col gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8705D]">
                    01 / Problem
                  </span>
                  <p className="text-zinc-300 font-sans text-xs sm:text-sm leading-relaxed">
                    {expandedProject.problem}
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 flex flex-col gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#22D3EE]">
                    02 / Approach
                  </span>
                  <p className="text-zinc-300 font-sans text-xs sm:text-sm leading-relaxed">
                    {expandedProject.approach}
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/10 flex flex-col gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    03 / Result
                  </span>
                  <p className="text-zinc-300 font-sans text-xs sm:text-sm leading-relaxed">
                    {expandedProject.result}
                  </p>
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider mb-2.5">
                  04 / Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {expandedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-black/50 border border-white/10 text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {expandedProject.metrics.map((metric) => {
                const Icon = metric.icon;
                return (
                  <SpotlightCard
                    key={`${expandedProject.id}-${metric.label}`}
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
        )}
      </div>
    </section>
  );
}
