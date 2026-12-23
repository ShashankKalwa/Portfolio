import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';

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

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#architecture' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-3 sm:px-4 pointer-events-none">
        <div
          className={`pointer-events-auto flex items-center justify-between w-full max-w-5xl px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-[#18181B]/90 backdrop-blur-xl border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.45)] text-white'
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
              className={`text-[10px] sm:text-xs font-mono font-medium tracking-tight uppercase truncate transition-colors duration-300 ${
                scrolled ? 'text-zinc-300' : 'text-zinc-800'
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
                  scrolled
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
                scrolled
                  ? 'border-white/20 text-zinc-200 hover:bg-white/10 hover:text-white'
                  : 'border-black/20 text-[#18181B] hover:bg-black/5'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              RÉSUMÉ
            </a>
            <a
              href="#contact"
              className={`ml-1.5 text-xs font-mono font-semibold px-4 py-1.5 rounded-full flex items-center gap-1 transition-all ${
                scrolled
                  ? 'bg-white text-black hover:bg-[#22D3EE]'
                  : 'bg-[#18181B] text-white hover:bg-[#C8705D]'
              }`}
            >
              LET&apos;S TALK
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-1.5 rounded-full flex-shrink-0 ${
              scrolled
                ? 'text-white hover:bg-white/10'
                : 'text-zinc-900 hover:bg-black/5'
            }`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
        className={`fixed inset-0 z-30 bg-black/95 backdrop-blur-2xl md:hidden transition-all duration-300 flex flex-col justify-center items-center p-6 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
            Navigation
          </div>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-space font-bold text-white hover:text-[#22D3EE] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col items-center gap-3 mt-4">
            <a
              href="/resume.pdf"
              download="Shashank_Kalwa_Resume.pdf"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="px-6 py-3 rounded-full border border-white/25 text-white font-mono text-sm font-semibold tracking-wide flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Download className="w-4 h-4" />
              RÉSUMÉ
            </a>
            <a
              href="#contact"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#C8705D] to-[#7C5CFF] text-white font-mono text-sm font-semibold tracking-wide"
            >
              LET&apos;S COLLABORATE
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
