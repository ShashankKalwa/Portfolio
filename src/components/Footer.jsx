import React, { useState } from 'react';
import { ArrowUp, Mail, Phone, Github, Linkedin, Copy, Check, MapPin } from 'lucide-react';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import DecryptedText from './reactbits/DecryptedText';

export default function Footer() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const email = 'shashankkalwa2005@gmail.com';
  const phone = '+91 82628 36430';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#071A15] text-white pt-20 pb-12 px-4 sm:px-8 md:px-12 border-t border-[#13382D] overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-[#10B981]/15 to-transparent rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-14">
        {/* Display CTA */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#22D3EE] tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <DecryptedText
              text="05 / Contact"
              animateOn="view"
              sequential
              speed={35}
              maxIterations={10}
            />
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-7xl font-space font-bold uppercase tracking-tight leading-[1.02] text-white">
            LET&apos;S BUILD <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-[#10B981] to-[#7C5CFF]">
              SOMETHING
            </span>{' '}
            <br className="sm:hidden" />
            EXTRAORDINARY.
          </h2>
        </div>

        {/* Contact Action Hub */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#0B251E]/80 border border-[#174839] rounded-3xl p-5 sm:p-8 backdrop-blur-xl">
          <div className="md:col-span-8 flex flex-col gap-3">
            <span className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
              Direct Email
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-base sm:text-2xl md:text-3xl font-space font-bold text-white tracking-tight break-all">
                {email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#12382D] border border-emerald-500/30 text-emerald-300 font-mono text-xs hover:bg-[#1a4a3c] transition-colors"
                title="Copy email to clipboard"
                aria-label={copied ? 'Email copied to clipboard' : 'Copy email address to clipboard'}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-mono text-zinc-300 pt-1">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <Phone className="w-3.5 h-3.5" />
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:underline">
                  {phone}
                </a>
              </span>
              <span className="text-zinc-600 hidden sm:inline">|</span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                Kolhapur, Maharashtra, India
              </span>
            </div>

            <p className="text-xs font-sans text-zinc-400 mt-1">
              Open to full-stack software engineering internships, entry-level roles, and AI project collaborations.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-end">
            <a
              href={`mailto:${email}`}
              className="w-full md:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#10B981] text-black font-mono text-xs font-bold tracking-wider uppercase text-center hover:opacity-90 transition-opacity shadow-[0_10px_25px_rgba(34,211,238,0.25)]"
            >
              SEND EMAIL
            </a>
          </div>
        </div>

        {/* Directory */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-[#13382D] font-mono text-xs">
          <div>
            <div className="text-zinc-500 uppercase mb-3">Connect</div>
            <div className="flex flex-col gap-2">
              <a
                href="https://github.com/ShashankKalwa"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-300 hover:text-[#22D3EE] transition-colors flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/shashank-kalwa/"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-300 hover:text-[#22D3EE] transition-colors flex items-center gap-2"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
              <a
                href={`mailto:${email}`}
                className="text-zinc-300 hover:text-[#22D3EE] transition-colors flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" /> Email
              </a>
            </div>
          </div>

          <div>
            <div className="text-zinc-500 uppercase mb-3">Navigation</div>
            <div className="flex flex-col gap-2">
              <a href="#hero" className="text-zinc-300 hover:text-[#22D3EE] transition-colors">
                Home
              </a>
              <a href="#about" className="text-zinc-300 hover:text-[#22D3EE] transition-colors">
                About
              </a>
              <a href="#work" className="text-zinc-300 hover:text-[#22D3EE] transition-colors">
                Projects
              </a>
              <a href="#architecture" className="text-zinc-300 hover:text-[#22D3EE] transition-colors">
                Tech Matrix
              </a>
            </div>
          </div>

          <div>
            <div className="text-zinc-500 uppercase mb-3">Education</div>
            <div className="text-zinc-300 flex flex-col gap-1">
              <div className="text-white font-semibold">B.Tech CSE (Pursuing)</div>
              <div className="text-zinc-400">Dr. D.Y. Patil College of Engg, Kolhapur</div>
              <div className="text-zinc-500">Diploma in IT, GP Solapur</div>
            </div>
          </div>

          <div className="flex flex-col justify-between items-start sm:items-end">
            <div className="text-zinc-500 uppercase mb-3">Back to Top</div>
            <button
              type="button"
              onClick={scrollToTop}
              className="w-11 h-11 rounded-full border border-[#174839] bg-[#0B251E] flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#22D3EE] hover:bg-[#22D3EE]/20 transition-all duration-200"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[#13382D]/80 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-zinc-500 gap-4">
          <div>
            &copy; {new Date().getFullYear()} SHASHANK KALWA. ALL RIGHTS RESERVED.
          </div>
          <div className="text-zinc-400">
            KOLHAPUR, MAHARASHTRA, INDIA
          </div>
        </div>
      </div>
    </footer>
  );
}
