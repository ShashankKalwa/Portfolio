import React from 'react';
import { Terminal } from 'lucide-react';
import DecryptedText from './reactbits/DecryptedText';
import ScrollReveal from './reactbits/ScrollReveal';

export default function KineticManifesto() {
  return (
    <section className="relative w-full bg-[#EDE7DF] text-[#18181B] py-20 sm:py-28 px-4 sm:px-8 md:px-12 overflow-hidden border-y border-black/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gradient-to-r from-[#C8705D]/15 via-[#7C5CFF]/10 to-[#22D3EE]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-start gap-8">
        <div className="flex items-center gap-2.5 font-mono text-xs text-[#C8705D] tracking-widest uppercase bg-white/80 border border-black/10 px-4 py-2 rounded-full shadow-sm">
          <Terminal className="w-4 h-4 text-[#C8705D]" />
          <DecryptedText
            text="Design Philosophy"
            animateOn="view"
            sequential
            speed={35}
            maxIterations={10}
          />
        </div>

        <ScrollReveal
          enableBlur={true}
          baseOpacity={0.15}
          baseRotation={1.5}
          blurStrength={3}
          mode="enter"
          duration={0.8}
          containerClassName="!my-0"
          textClassName="!text-2xl sm:!text-4xl md:!text-5xl lg:!text-6xl font-space !font-bold !leading-[1.15] tracking-tight text-[#18181B] uppercase"
        >
          I don&apos;t just build applications. <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8705D] via-[#914233] to-[#4338CA] select-none">
            I engineer practical systems
          </span>{' '}
          where strong CS fundamentals meet clean, scalable interfaces.
        </ScrollReveal>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 pt-8 border-t border-black/10 font-mono text-xs">
          <div>
            <div className="text-zinc-500 uppercase">AI &amp; RAG Stack</div>
            <div className="text-[#18181B] font-bold text-sm mt-1">Gemini 2.5 + HuggingFace</div>
          </div>
          <div>
            <div className="text-zinc-500 uppercase">Data &amp; Realtime</div>
            <div className="text-[#18181B] font-bold text-sm mt-1">Supabase pgvector + Redis</div>
          </div>
          <div>
            <div className="text-zinc-500 uppercase">Core Backend</div>
            <div className="text-[#18181B] font-bold text-sm mt-1">FastAPI + Java + Python</div>
          </div>
          <div>
            <div className="text-zinc-500 uppercase">Delivery</div>
            <div className="text-[#18181B] font-bold text-sm mt-1">CI/CD + Docker + Pytest</div>
          </div>
        </div>
      </div>
    </section>
  );
}
