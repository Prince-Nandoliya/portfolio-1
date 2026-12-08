import React from 'react';
import AboutComponent from '../components/About';
import { User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-28 pb-20 space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slatebg-800 border border-steel/30 text-xs font-mono text-steel-soft">
          <User className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
          <span>ABOUT // PRINCE NANDOLIYA</span>
        </div>
        <h1 className="hero-display-title font-display font-bold text-white tracking-tight">
          Know <span className="text-steel">Who I Am</span>
        </h1>
        <p className="text-ink-muted text-sm sm:text-base max-w-2xl mx-auto">
          Full Stack Developer focused on resilient architectures, clean APIs, and accessible interfaces.
        </p>
      </div>

      <AboutComponent />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-7 sm:p-8 rounded-2xl blueprint-surface corner-ticks flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h2 className="text-lg font-bold text-white font-heading">
              Want to inspect the stack or live builds?
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Explore my technical ecosystem or jump straight into project specifications.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/skills"
              className="px-5 py-2.5 rounded-xl bg-slatebg-800 hover:bg-slatebg-700 text-white text-xs sm:text-sm font-semibold border border-steel/35 transition-colors"
            >
              Stack Matrix
            </Link>
            <Link
              to="/projects"
              className="px-5 py-2.5 rounded-xl bg-steel hover:bg-steel-hover text-steel-ink text-xs sm:text-sm font-bold shadow-sm transition-all"
            >
              View Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
