import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';

export default function ServicesAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const services = [
    {
      id: 'fullstack-ai',
      number: '01',
      title: 'Full-Stack Web & AI Application Development',
      summary:
        'Building end-to-end deployed web applications that connect responsive React frontends with FastAPI backends.',
      deliverables: [
        'FastAPI & AsyncIO REST APIs with Pydantic validation',
        'React 19 / Vite frontends with responsive Tailwind CSS layouts',
        'Supabase PostgreSQL schemas & Row Level Security (RLS)',
        'Upstash Redis caching & SlowAPI rate limiting',
      ],
      tech: 'FastAPI, React, Supabase, Python, Redis',
    },
    {
      id: 'rag-pipelines',
      number: '02',
      title: 'Retrieval-Augmented Generation (RAG) Pipelines',
      summary:
        'Designing multi-step LLM pipelines that extract claims, retrieve real-time web evidence, and produce explainable results.',
      deliverables: [
        'Gemini 2.5 Flash extraction & Gemini 2.5 Pro evidence reasoning',
        'Tavily API & Google Fact Check live retrieval integration',
        'Multilingual vector embeddings (multilingual-e5-small) & pgvector',
        'Hybrid scoring with BERT signals & manipulation heuristics',
      ],
      tech: 'Gemini 2.5, HuggingFace, pgvector, Tavily, Python',
    },
    {
      id: 'realtime-streaming',
      number: '03',
      title: 'Real-Time Feeds & Background Scheduling',
      summary:
        'Creating WebSocket-powered live feeds and scheduled background reanalysis workflows.',
      deliverables: [
        'Supabase Realtime WebSocket channels for live UI updates',
        'APScheduler background jobs & periodic reanalysis',
        'Redis caching and low-latency state updates',
      ],
      tech: 'Supabase Realtime, WebSockets, APScheduler, Redis',
    },
    {
      id: 'devops-cicd',
      number: '04',
      title: 'Docker, CI/CD & Cloud Deployment',
      summary:
        'Shipping reliable software with automated testing, code quality checks, and containerized hosting.',
      deliverables: [
        'Dockerized Python backends for reproducible deployments',
        'GitHub Actions CI/CD (Flake8, ESLint, Pytest, Vite build)',
        'Production hosting on Vercel and Render',
      ],
      tech: 'Docker, GitHub Actions, Pytest, Vercel, Render',
    },
  ];

  return (
    <section
      id="services"
      className="relative w-full bg-[#EDE7DF] text-[#18181B] py-20 sm:py-24 px-4 sm:px-8 md:px-12 overflow-hidden flex flex-col justify-center border-t border-black/10"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-black/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#C8705D] tracking-widest uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[#C8705D]" />
              <DecryptedText
                text="04 / Capabilities"
                animateOn="view"
                sequential
                speed={35}
                maxIterations={10}
              />
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-space font-bold uppercase tracking-tight text-[#18181B]">
              Services &amp; Offerings
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-600 max-w-xs text-left sm:text-right">
            FULL-STACK DEVELOPMENT &amp; APPLIED AI SYSTEMS
          </p>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col border-t border-black/15">
          {services.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.id}
                className={`border-b border-black/15 transition-colors duration-300 ${
                  isOpen ? 'bg-white/75 shadow-[0_12px_35px_rgba(24,24,27,0.06)]' : 'hover:bg-white/40'
                }`}
              >
                <button
                  type="button"
                  id={`service-trigger-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${item.id}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full py-5 sm:py-7 px-3 sm:px-6 flex items-center justify-between gap-4 text-left select-none"
                >
                  <div className="flex items-center gap-3 sm:gap-6 min-w-0">
                    <span className="font-mono text-sm sm:text-lg font-bold text-[#C8705D] flex-shrink-0">
                      {item.number}
                    </span>
                    <h3 className="text-lg sm:text-2xl md:text-3xl font-space font-bold text-[#18181B] tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-black/15 bg-white flex items-center justify-center flex-shrink-0 text-[#18181B] shadow-sm" aria-hidden="true">
                    {isOpen ? <Minus className="w-4 h-4 text-[#C8705D]" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`service-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`service-trigger-${item.id}`}
                    className="px-3 sm:px-6 pb-7 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-black/10"
                  >
                    <div className="lg:col-span-6 flex flex-col gap-4">
                      <p className="text-sm sm:text-base text-zinc-700 font-sans leading-relaxed">
                        {item.summary}
                      </p>
                      <div className="p-3.5 rounded-2xl bg-[#EDE7DF] border border-black/10 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                        <span className="text-zinc-500 uppercase">Stack:</span>
                        <span className="text-[#18181B] font-bold">{item.tech}</span>
                      </div>
                    </div>

                    <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-1">
                          What I Deliver:
                        </div>
                        {item.deliverables.map((deliv, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700">
                            <span className="text-[#C8705D] mt-0.5 font-bold">-</span>
                            <span>{deliv}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-1">
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#18181B] text-white font-mono text-xs font-bold hover:bg-[#C8705D] transition-all shadow-sm"
                        >
                          GET IN TOUCH
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
