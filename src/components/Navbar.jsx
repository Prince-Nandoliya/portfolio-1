import React, { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import confetti from 'canvas-confetti';

const NAV_LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Education', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const triggerResumeConfetti = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    confetti({
      particleCount: 65,
      spread: 60,
      origin: { y: 0.15 },
      colors: ['#6ea0d1', '#ffffff', '#323946', '#8cb7e0'],
    });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      setActiveSection(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slatebg-900/95 backdrop-blur-xl border-b border-black/30 py-3.5 shadow-[0_4px_16px_rgba(12,15,20,0.5)]'
          : 'bg-slatebg-900/90 backdrop-blur-md border-b border-black/25 py-4 shadow-[0_2px_10px_rgba(12,15,20,0.35)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, 'home')}
            className="group flex items-center gap-2.5 text-2xl sm:text-[1.65rem] font-bold tracking-wide text-white font-heading"
          >
            <span>
              Prince<span className="text-steel">.dev</span>
            </span>
          </a>

          {/* Desktop Single-Page Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-1 py-2 text-base sm:text-[1.0625rem] font-semibold transition-colors ${
                    isActive
                      ? 'text-steel'
                      : 'text-white hover:text-steel'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-steel"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="/PrinceResume.pdf"
              download="Prince_Nandoliya_Resume.pdf"
              onClick={triggerResumeConfetti}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-steel hover:bg-steel-hover text-steel-ink text-sm font-bold shadow-sm transition-all active:scale-95"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href="/PrinceResume.pdf"
              download="Prince_Nandoliya_Resume.pdf"
              onClick={triggerResumeConfetti}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-steel text-steel-ink flex items-center justify-center"
              aria-label="Download Resume"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-slatebg-800 border border-steel/30 text-white hover:bg-slatebg-700 flex items-center justify-center"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-slatebg-900/95 backdrop-blur-2xl border-b border-steel/20 px-4 pt-3 pb-6 space-y-1.5"
        >
          <nav aria-label="Mobile" className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`block px-2 py-2.5 text-base font-semibold transition-colors border-b ${
                    isActive
                      ? 'text-steel border-steel'
                      : 'text-white border-transparent hover:text-steel'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="pt-3">
            <a
              href="/PrinceResume.pdf"
              download="Prince_Nandoliya_Resume.pdf"
              onClick={triggerResumeConfetti}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-steel text-steel-ink font-bold text-sm"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
