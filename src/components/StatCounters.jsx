import React, { useState, useEffect, useRef } from 'react';
import { Activity, ShieldCheck, Zap, Award } from 'lucide-react';

export default function StatCounters() {
  const containerRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState({
    pipelineSteps: 0,
    taxonomyLabels: 0,
    latency: 100,
    testPass: 0,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let startTime = null;
          const duration = 1600;

          const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            setCounts({
              pipelineSteps: Math.floor(12 * ease),
              taxonomyLabels: Math.floor(7 * ease),
              latency: Math.max(50, Math.floor(100 - 50 * ease)),
              testPass: Math.floor(100 * ease),
            });

            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const stats = [
    {
      label: 'VERIFICATION PIPELINE',
      value: `${counts.pipelineSteps}-STEP`,
      sub: 'Gemini 2.5 Flash, ClaimBuster, Tavily & Gemini 2.5 Pro',
      icon: Activity,
      accent: '#22D3EE',
    },
    {
      label: 'VERDICT TAXONOMY',
      value: `${counts.taxonomyLabels}-LABEL`,
      sub: 'Explainable classification with credibility-weighted scoring',
      icon: Zap,
      accent: '#C8705D',
    },
    {
      label: 'REALTIME STREAMING',
      value: `<${counts.latency}ms`,
      sub: 'Supabase Realtime WebSockets & Upstash Redis caching',
      icon: ShieldCheck,
      accent: '#7C5CFF',
    },
    {
      label: 'CI/CD AUTOMATION',
      value: `${counts.testPass}%`,
      sub: 'Automated GitHub Actions with Flake8, ESLint & Pytest',
      icon: Award,
      accent: '#10B981',
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#18181B] text-white py-16 sm:py-20 px-4 sm:px-8 md:px-12 border-t border-zinc-800"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <div
              key={st.label}
              className="p-6 rounded-3xl bg-zinc-900/80 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between gap-4 shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
                  {st.label}
                </span>
                <Icon className="w-4 h-4" style={{ color: st.accent }} />
              </div>

              <div
                className="text-4xl sm:text-5xl font-space font-bold tracking-tight"
                style={{ color: st.accent }}
              >
                {st.value}
              </div>

              <p className="text-zinc-400 font-sans text-xs leading-relaxed border-t border-zinc-800/80 pt-3">
                {st.sub}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
