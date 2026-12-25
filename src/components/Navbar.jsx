import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { index: '01', label: 'Work', sub: 'VeritasAI · TradeX · PlantDoctor AI', href: '#work' },
    { index: '02', label: 'About', sub: 'Background & Stack', href: '#about' },
    { index: '03', label: 'Contact', sub: 'Get in touch', href: '#contact' },
  ];

  const isDarkBar = scrolled || mobileMenuOpen;

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-3 sm:px-4 pointer-events-none">
        <div
          className={`pointer-events-auto flex items-center justify-between w-full max-w-5xl px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
            isDarkBar
              ? 'bg-[#18181B]/95 backdrop-blur-xl border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.45)] text-white'
              : 'bg-[#EDE7DF]/90 backdrop-blur-md border border-black/10 shadow-[0_4px_20px_rgba(0,0,0,0.06)] text-[#18181B]'
          }`}
        >
          {/* Left Status Pill */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span
              className={`text-[10px] sm:text-xs font-mono font-medium tracking-tight uppercase truncate transition-colors duration-300 motion-reduce:transition-none ${
                isDarkBar ? 'text-zinc-300' : 'text-zinc-800'
              }`}
            >
              Available for New Project
            </span>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-1.5" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-xs font-mono px-3 py-1.5 rounded-full transition-colors ${
                  isDarkBar
                    ? 'text-zinc-400 hover:text-white hover:bg-white/10'
                    : 'text-zinc-600 hover:text-black hover:bg-black/5'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download="Shashank_Kalwa_Resume.pdf"
              className={`ml-1 text-xs font-mono font-medium px-3.5 py-1.5 rounded-full border flex items-center gap-1.5 transition-all ${
                isDarkBar
                  ? 'border-white/20 text-zinc-200 hover:bg-white/10 hover:text-white'
                  : 'border-black/20 text-[#18181B] hover:bg-black/5'
              }`}
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              RÉSUMÉ
            </a>
            <a
              href="#contact"
              className={`ml-1.5 text-xs font-mono font-semibold px-4 py-1.5 rounded-full flex items-center gap-1 transition-all ${
                isDarkBar
                  ? 'bg-white text-black hover:bg-[#22D3EE]'
                  : 'bg-[#18181B] text-white hover:bg-[#C8705D]'
              }`}
            >
              LET&apos;S TALK
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-1.5 rounded-full flex-shrink-0 transition-colors motion-reduce:transition-none ${
              isDarkBar
                ? 'text-white hover:bg-white/10'
                : 'text-zinc-900 hover:bg-black/5'
            }`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-30 bg-[#141416]/[0.98] backdrop-blur-2xl md:hidden transition-opacity duration-200 motion-reduce:transition-none flex flex-col justify-between pt-24 pb-8 px-5 sm:px-8 overflow-y-auto ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-full max-w-md mx-auto flex flex-col gap-6">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#22D3EE] tracking-widest uppercase border-b border-white/10 pb-3">
            <span>Navigation</span>
            <span className="text-zinc-500">Shashank Kalwa</span>
          </div>

          <nav className="flex flex-col" aria-label="Mobile Links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => setMobileMenuOpen(false)}
                className="group py-4 border-b border-white/10 flex items-center justify-between gap-4 active:bg-white/5 transition-colors"
              >
                <div className="flex items-baseline gap-3.5 min-w-0">
                  <span className="font-mono text-xs text-[#C8705D] font-bold">
                    {link.index}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-2xl font-space font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                      {link.label}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {link.sub}
                    </span>
                  </div>
                </div>
                <span className="w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-zinc-300 group-hover:border-[#22D3EE] group-hover:text-[#22D3EE] transition-colors flex-shrink-0">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </nav>

          {/* Primary Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href="/resume.pdf"
              download="Shashank_Kalwa_Resume.pdf"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-4 rounded-full border border-white/20 bg-white/5 text-white font-mono text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              RÉSUMÉ
            </a>
            <a
              href="#contact"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-4 rounded-full bg-[#22D3EE] text-black font-mono text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 hover:bg-white transition-colors"
            >
              LET&apos;S TALK
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Social & Location Row */}
        <div className="w-full max-w-md mx-auto pt-6 mt-6 border-t border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {[
              { icon: Github, href: 'https://github.com/ShashankKalwa', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/shashank-kalwa/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:shashankkalwa2005@gmail.com', label: 'Email' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  aria-label={item.label}
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-zinc-300 hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
            Kolhapur, India
          </span>
        </div>
      </div>
    </>
  );
}
