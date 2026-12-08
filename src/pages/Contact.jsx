import React from 'react';
import ContactComponent from '../components/Contact';
import { MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-28 pb-20 space-y-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slatebg-800 border border-steel/30 text-xs font-mono text-steel-soft">
          <MessageSquare className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
          <span>DISPATCH // DIRECT COMMUNICATION</span>
        </div>
        <h1 className="hero-display-title font-display font-bold text-white tracking-tight">
          Let&apos;s Work <span className="text-steel">Together</span>
        </h1>
        <p className="text-ink-muted text-sm sm:text-base max-w-2xl mx-auto">
          Reach out directly via email, phone, or transmit a message using the dispatch console below.
        </p>
      </div>

      <ContactComponent />
    </div>
  );
}
