import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Mail, Phone, ArrowUp, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const footerLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Education', id: 'experience' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleAnchorClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <footer className="pt-14 pb-10 bg-slatebg-950 border-t border-steel/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-steel/20">
          {/* Brand */}
          <div className="space-y-2.5 text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => handleAnchorClick(e, 'home')}
              className="inline-flex items-center gap-2.5 text-lg font-bold font-heading text-white"
            >
              <div className="w-8 h-8 rounded-lg bg-steel flex items-center justify-center">
                <span className="text-steel-ink font-display font-extrabold text-xs">PN</span>
              </div>
              <span>
                Prince<span className="text-steel font-mono text-sm">.dev</span>
              </span>
            </a>
            <p className="text-xs text-ink-muted max-w-sm">
              Full Stack Web Developer &amp; MERN Architect crafting resilient APIs and accessible web experiences.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-muted">
              <MapPin className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
              <span>Bhavnagar, Gujarat • IST (UTC+5:30)</span>
            </div>
          </div>

          {/* Navigation Section Links */}
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-ink-secondary">
            {footerLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleAnchorClick(e, link.id)}
                className="hover:text-steel transition-colors py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social Links & Top Button */}
          <div className="flex items-center gap-2.5">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="min-w-[40px] min-h-[40px] rounded-full bg-slatebg-800 border border-steel/60 text-white hover:bg-steel hover:text-steel-ink hover:border-steel flex items-center justify-center transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="min-w-[40px] min-h-[40px] rounded-full bg-slatebg-800 border border-steel/60 text-white hover:bg-steel hover:text-steel-ink hover:border-steel flex items-center justify-center transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="min-w-[40px] min-h-[40px] rounded-full bg-slatebg-800 border border-steel/60 text-white hover:bg-steel hover:text-steel-ink hover:border-steel flex items-center justify-center transition-colors"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`tel:${personal.rawPhone}`}
              className="min-w-[40px] min-h-[40px] rounded-full bg-slatebg-800 border border-steel/60 text-white hover:bg-steel hover:text-steel-ink hover:border-steel flex items-center justify-center transition-colors"
              aria-label="Call Phone"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="min-w-[40px] min-h-[40px] px-3 rounded-xl bg-steel hover:bg-steel-hover text-steel-ink font-bold shadow-sm active:scale-95 transition-all ml-1 flex items-center justify-center"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-ink-muted gap-3 font-mono">
          <p>&copy; {CURRENT_YEAR} Prince Nandoliya // All rights reserved.</p>
          <p className="text-ink-muted">React 19 • Vite • Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
