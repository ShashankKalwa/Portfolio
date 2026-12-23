import React from 'react';
import { GraduationCap, Code2, ShieldCheck, Globe } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import DecryptedText from './reactbits/DecryptedText';

export default function StatCounters() {
  const highlights = [
    {
      label: 'EDUCATION',
      value: 'B.Tech CSE',
      meta: '08/2025 – Pursuing',
      sub: "Dr. D.Y. Patil Pratisthan's College of Engineering, Kolhapur · Diploma in IT, GP Solapur (2021–2024)",
      icon: GraduationCap,
      accent: '#22D3EE',
    },
    {
      label: 'CORE CS & DSA',
      value: 'Java + Python',
      meta: 'CS Fundamentals',
      sub: 'Strong foundation in Core Java, C/C++, Object-Oriented Programming (OOP), DSA & REST APIs',
      icon: Code2,
      accent: '#C8705D',
    },
    {
      label: 'ENGINEERING RIGOR',
      value: 'CI/CD + AI',
      meta: 'Workflow & Quality',
      sub: 'Agentic AI coding tools paired with Docker, GitHub Actions, Flake8, ESLint & Pytest checks',
      icon: ShieldCheck,
      accent: '#7C5CFF',
    },
    {
      label: 'COMMUNICATION',
      value: '4 Languages',
      meta: 'Team Collaboration',
      sub: 'English (Fluent) · Hindi (Proficient) · Marathi (Conversational) · Telugu (Native)',
      icon: Globe,
      accent: '#10B981',
    },
  ];

  return (
    <section
      aria-label="Engineering and Education Highlights"
      className="relative w-full bg-[#18181B] text-white py-16 sm:py-20 px-4 sm:px-8 md:px-12 border-t border-zinc-800"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-800 pb-5 gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <DecryptedText
                text="Credentials & Strengths"
                animateOn="view"
                sequential
                speed={35}
                maxIterations={10}
              />
            </div>
            <h2 className="text-2xl sm:text-4xl font-space font-bold uppercase tracking-tight">
              Academic &amp; Engineering Profile
            </h2>
          </div>
          <div className="font-mono text-xs text-zinc-400">
            KOLHAPUR · SOLAPUR
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard
                key={item.label}
                theme="dark"
                spotlightColor={item.accent}
                intensity={0.24}
                borderGlow={0.8}
                spotlightSize={220}
                className="!p-6 !rounded-3xl border border-zinc-800/80 transition-colors duration-300 flex flex-col justify-between gap-4"
                style={{
                  '--spotlight-card-surface': 'rgba(24, 24, 27, 0.8)',
                  '--spotlight-card-shadow': '0 15px 30px rgba(0, 0, 0, 0.4)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
                    {item.label}
                  </span>
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: item.accent }} aria-hidden="true" />
                </div>

                <div>
                  <div
                    className="text-2xl sm:text-3xl font-space font-bold tracking-tight"
                    style={{ color: item.accent }}
                  >
                    {item.value}
                  </div>
                  <div className="font-mono text-[11px] text-zinc-400 mt-1">
                    {item.meta}
                  </div>
                </div>

                <p className="text-zinc-300 font-sans text-xs leading-relaxed border-t border-zinc-800/80 pt-3">
                  {item.sub}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
