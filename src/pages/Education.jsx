import React from 'react';
import ExperienceTimeline from '../components/ExperienceTimeline';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Education() {
  return (
    <div className="pt-28 pb-20 space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slatebg-800 border border-steel/30 text-xs font-mono text-steel-soft">
          <GraduationCap className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
          <span>CREDENTIALS // ACADEMIC &amp; TRAINING</span>
        </div>
        <h1 className="hero-display-title font-display font-bold text-white tracking-tight">
          Education &amp; <span className="text-steel">Certifications</span>
        </h1>
        <p className="text-ink-muted text-sm sm:text-base max-w-2xl mx-auto">
          Computer applications degree coursework at Surendranagar University paired with full-stack engineering training.
        </p>
      </div>

      <ExperienceTimeline />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-7 sm:p-8 rounded-2xl blueprint-surface corner-ticks flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <h2 className="text-lg font-bold text-white font-heading">
              Looking for a dedicated junior developer or intern?
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Strong CS foundations, rapid execution, and hands-on MERN &amp; PostgreSQL builds.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-steel hover:bg-steel-hover text-steel-ink font-bold shadow-sm transition-all text-xs sm:text-sm shrink-0"
          >
            <span>Contact Prince</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
