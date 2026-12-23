import React, { useState, useEffect } from 'react';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

export default function Preloader({ onComplete }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      if (onComplete) onComplete();
      return undefined;
    }

    let rafId;
    let holdTimer;
    let doneTimer;
    let startTime = null;
    const countDuration = 650;

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const ratio = Math.min(elapsed / countDuration, 1);
      const nextProgress = Math.round(ratio * 100);
      setProgress(nextProgress);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        holdTimer = setTimeout(() => {
          setIsFading(true);
          doneTimer = setTimeout(() => {
            if (onComplete) onComplete();
          }, 300);
        }, 50);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Shashank Kalwa portfolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#121214] p-6 sm:p-8 md:p-14 text-white transition-all duration-300 pointer-events-auto ${
        isFading ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Top minimal bar */}
      <div className="w-full flex items-center justify-between text-xs font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-ping" aria-hidden="true" />
          <span>SHASHANK KALWA</span>
        </div>
        <div>PORTFOLIO 2026</div>
      </div>

      {/* Center Counter */}
      <div className="flex flex-col items-center justify-center my-auto w-full max-w-lg">
        <div className="text-[20vw] sm:text-[14vw] md:text-[130px] font-bold font-space tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600 leading-none select-none tabular-nums">
          {progress.toString().padStart(3, '0')}
          <span className="text-2xl md:text-4xl text-[#22D3EE] font-mono ml-2">%</span>
        </div>

        {/* Progress Bar */}
        <div
          className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden mt-8 border border-zinc-800"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Portfolio loading progress"
        >
          <div
            className="h-full bg-gradient-to-r from-[#C8705D] via-[#22D3EE] to-[#7C5CFF] transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-5 font-mono text-xs text-zinc-400 tracking-wider uppercase">
          {progress < 100 ? 'Loading Portfolio...' : 'Ready'}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="w-full flex items-center justify-between text-[11px] font-mono text-zinc-600 tracking-wider uppercase">
        <span>Full-Stack &amp; AI Systems</span>
        <span>Kolhapur, India</span>
      </div>
    </div>
  );
}
