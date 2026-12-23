import React from 'react';
import {
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Monitor,
  Server,
  Sparkles,
  Zap,
} from 'lucide-react';
import LogoLoop from './reactbits/LogoLoop';

const STACK_LOGOS = [
  { node: <Server className="w-4 h-4 text-[#0891B2]" aria-hidden="true" />, title: 'Python' },
  { node: <Zap className="w-4 h-4 text-[#0891B2]" aria-hidden="true" />, title: 'FastAPI' },
  { node: <Code2 className="w-4 h-4 text-[#0891B2]" aria-hidden="true" />, title: 'Java' },
  { node: <Cpu className="w-4 h-4 text-[#0891B2]" aria-hidden="true" />, title: 'C / C++' },
  { node: <Code2 className="w-4 h-4 text-[#0891B2]" aria-hidden="true" />, title: 'JavaScript' },
  { node: <Sparkles className="w-4 h-4 text-[#6D28D9]" aria-hidden="true" />, title: 'Gemini 2.5' },
  { node: <Sparkles className="w-4 h-4 text-[#6D28D9]" aria-hidden="true" />, title: 'HuggingFace' },
  { node: <Layers className="w-4 h-4 text-[#6D28D9]" aria-hidden="true" />, title: 'RAG Pipelines' },
  { node: <Database className="w-4 h-4 text-[#C8705D]" aria-hidden="true" />, title: 'Supabase PostgreSQL' },
  { node: <Database className="w-4 h-4 text-[#C8705D]" aria-hidden="true" />, title: 'pgvector' },
  { node: <Zap className="w-4 h-4 text-[#C8705D]" aria-hidden="true" />, title: 'Upstash Redis' },
  { node: <Database className="w-4 h-4 text-[#C8705D]" aria-hidden="true" />, title: 'MySQL' },
  { node: <Monitor className="w-4 h-4 text-[#047857]" aria-hidden="true" />, title: 'React' },
  { node: <Zap className="w-4 h-4 text-[#047857]" aria-hidden="true" />, title: 'Vite' },
  { node: <Layers className="w-4 h-4 text-[#047857]" aria-hidden="true" />, title: 'Tailwind CSS' },
  { node: <Layers className="w-4 h-4 text-[#B45309]" aria-hidden="true" />, title: 'Docker' },
  { node: <GitBranch className="w-4 h-4 text-[#B45309]" aria-hidden="true" />, title: 'GitHub Actions' },
  { node: <Globe className="w-4 h-4 text-[#B45309]" aria-hidden="true" />, title: 'Vercel & Render' },
];

export default function TechLogoStrip() {
  return (
    <div className="w-full bg-[#E5DED4] text-[#18181B] border-y border-black/10 py-4 px-2">
      <div className="max-w-7xl mx-auto">
        <LogoLoop
          logos={STACK_LOGOS}
          speed={55}
          direction="left"
          logoHeight={22}
          gap={40}
          labels="inline"
          fadeOut={true}
          fadeOutWidth={0.08}
          pauseOnHover={true}
          draggable={false}
          intro={false}
          ariaLabel="Core engineering technologies"
          className="font-mono text-[#18181B]"
        />
      </div>
    </div>
  );
}
