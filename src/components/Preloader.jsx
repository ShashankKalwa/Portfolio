import React, { useState, useEffect } from 'react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 600);
          }, 250);
          return 100;
        }
        const diff = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + diff, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#121214] p-6 sm:p-8 md:p-14 text-white transition-all duration-700 pointer-events-auto ${
        isFading ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Top minimal bar */}
      <div className="w-full flex items-center justify-between text-xs font-mono text-zinc-500 uppercase tracking-widest border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-ping" />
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
        <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden mt-8 border border-zinc-800">
          <div
            className="h-full bg-gradient-to-r from-[#C8705D] via-[#22D3EE] to-[#7C5CFF] transition-all duration-100 ease-out"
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
