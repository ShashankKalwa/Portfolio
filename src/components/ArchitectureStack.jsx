import React, { useState } from 'react';
import { Server, Database, Monitor, Cloud, Sparkles, Cpu } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import DecryptedText from './reactbits/DecryptedText';

export default function ArchitectureStack() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    {
      id: 'languages',
      title: 'Languages & Core CS',
      icon: Server,
      accent: '#0891B2',
      description: 'Programming languages, OOP, and data structures & algorithms',
      skills: [
        { name: 'Python', level: 'Backend & AI', desc: 'FastAPI, AsyncIO, Pydantic, APScheduler, Pytest' },
        { name: 'Java', level: 'Core CS', desc: 'OOP, Collections, Data Structures & Algorithms' },
        { name: 'C / C++', level: 'Fundamentals', desc: 'Memory Concepts, Problem Solving, DSA' },
        { name: 'JavaScript', level: 'Web', desc: 'ES6+, Async/Await, Interactive DOM & React' },
      ],
    },
    {
      id: 'ai-rag',
      title: 'AI, LLMs & RAG Pipelines',
      icon: Sparkles,
      accent: '#6D28D9',
      description: 'LLM orchestration, retrieval pipelines & vector embeddings',
      skills: [
        { name: 'Gemini 2.5 Flash & Pro', level: 'LLM Reasoning', desc: 'Claim Extraction, Evidence Synthesis, Fact Checking' },
        { name: 'HuggingFace Models', level: 'Embeddings', desc: 'multilingual-e5-small, BERT Linguistic Signals' },
        { name: 'RAG Pipelines', level: 'Retrieval', desc: 'Tavily API, Google Fact Check, Grounded Verdicts' },
        { name: 'Agentic Coding Tools', level: 'Workflow', desc: 'AI-Assisted Development with CI/CD & Testing' },
      ],
    },
    {
      id: 'data-realtime',
      title: 'Databases, Realtime & Caching',
      icon: Database,
      accent: '#C8705D',
      description: 'Relational storage, vector search, caching & WebSocket feeds',
      skills: [
        { name: 'Supabase (PostgreSQL)', level: 'Database', desc: 'Relational Schema, Auth, Row Level Security' },
        { name: 'pgvector', level: 'Vector Store', desc: 'Cosine Similarity Search & Semantic Clustering' },
        { name: 'Redis (Upstash)', level: 'Caching', desc: 'Response Caching & SlowAPI Rate Limiting' },
        { name: 'Supabase Realtime', level: 'WebSockets', desc: 'Live Feed Broadcasts & Trending Claims Sync' },
        { name: 'MySQL', level: 'Relational DB', desc: 'SQL Queries, Normalization & Indexing' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend & Web Development',
      icon: Monitor,
      accent: '#047857',
      description: 'Component frameworks, utility styling & responsive web design',
      skills: [
        { name: 'React.js (18 & 19)', level: 'UI Framework', desc: 'Hooks, Component Architecture & Realtime State' },
        { name: 'Vite', level: 'Build Tool', desc: 'Fast HMR Development & Production Bundling' },
        { name: 'Tailwind CSS', level: 'Styling', desc: 'Responsive Layouts, Design Systems & Utility CSS' },
        { name: 'HTML5 & CSS3', level: 'Fundamentals', desc: 'Semantic Structure, Flexbox & CSS Grid' },
      ],
    },
    {
      id: 'devops',
      title: 'DevOps, CI/CD & Hosting',
      icon: Cloud,
      accent: '#B45309',
      description: 'Containerization, automated testing & cloud deployment',
      skills: [
        { name: 'Docker', level: 'Containers', desc: 'Containerized FastAPI Backend Environments' },
        { name: 'GitHub Actions', level: 'CI/CD', desc: 'Automated Flake8, ESLint, Pytest & Build Checks' },
        { name: 'Git & GitHub', level: 'Version Control', desc: 'Branching, Pull Requests & Release Workflows' },
        { name: 'Vercel & Render', level: 'Deployment', desc: 'Frontend Edge Hosting & Cloud Backend Services' },
      ],
    },
  ];

  const filteredCategories =
    activeCategory === 'all'
      ? categories
      : categories.filter((c) => c.id === activeCategory);

  return (
    <section
      id="architecture"
      className="relative w-full bg-[#EDE7DF] text-[#18181B] py-20 sm:py-24 px-4 sm:px-8 md:px-12 overflow-hidden flex flex-col justify-center border-t border-black/10"
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-black/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#C8705D] tracking-widest uppercase mb-2">
              <Cpu className="w-4 h-4 text-[#C8705D]" />
              <DecryptedText
                text="03 / Technical Stack"
                animateOn="view"
                sequential
                speed={35}
                maxIterations={10}
              />
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-space font-bold uppercase tracking-tight text-[#18181B]">
              Tech Matrix
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter technical stack by category">
            {[
              { id: 'all', label: 'All' },
              { id: 'languages', label: 'Languages' },
              { id: 'ai-rag', label: 'AI & RAG' },
              { id: 'data-realtime', label: 'Databases' },
              { id: 'frontend', label: 'Frontend' },
              { id: 'devops', label: 'DevOps' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`font-mono text-xs px-3.5 py-1.5 rounded-full transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#18181B] text-white font-bold shadow-sm'
                    : 'bg-white/80 text-zinc-600 hover:text-[#18181B] border border-black/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Matrix */}
        <div className="flex flex-col gap-8">
          {filteredCategories.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.id}
                className="bg-white/75 backdrop-blur-xl border border-black/10 rounded-3xl p-5 sm:p-8 shadow-[0_15px_40px_rgba(24,24,27,0.06)] flex flex-col gap-6"
              >
                {/* Group Title Bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-black/10 pb-4 gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center border flex-shrink-0"
                      style={{
                        color: group.accent,
                        borderColor: `${group.accent}40`,
                        backgroundColor: `${group.accent}12`,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-2xl font-space font-bold text-[#18181B]">
                        {group.title}
                      </h3>
                      <p className="text-xs font-mono text-zinc-500">{group.description}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    {group.skills.length} Skills
                  </span>
                </div>

                {/* Skill Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {group.skills.map((skill) => (
                    <SpotlightCard
                      key={skill.name}
                      theme="light"
                      spotlightColor={group.accent}
                      intensity={0.38}
                      borderGlow={0.85}
                      spotlightSize={190}
                      className="group !p-4 sm:!p-5 !rounded-2xl border border-black/10 hover:border-black/25 transition-all duration-200 flex flex-col justify-between gap-2.5 hover:-translate-y-0.5"
                      style={{
                        '--spotlight-card-surface': 'rgba(237, 231, 223, 0.72)',
                        '--spotlight-card-shadow': '0 8px 24px -16px rgba(24, 24, 27, 0.14)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-space font-bold text-base text-[#18181B]">
                          {skill.name}
                        </span>
                        <span
                          className="font-mono text-[10px] px-2 py-0.5 rounded-md border whitespace-nowrap shrink-0"
                          style={{
                            color: group.accent,
                            borderColor: `${group.accent}40`,
                            backgroundColor: `${group.accent}10`,
                          }}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-zinc-600 leading-relaxed">
                        {skill.desc}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
