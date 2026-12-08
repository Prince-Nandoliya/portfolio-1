import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';
import Reveal from './Reveal';

export default function Contact() {
  const { personal } = portfolioData;

  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in your name, email, and message.' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({
        type: 'success',
        message: 'Message ready! Launching your default email client now.',
      });
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        confetti({
          particleCount: 65,
          spread: 60,
          colors: ['#6ea0d1', '#ffffff', '#323946', '#8cb7e0'],
        });
      }

      const subject = encodeURIComponent(
        formData.subject || `Portfolio Contact from ${formData.name}`
      );
      const body = encodeURIComponent(
        `Hi Prince,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;

      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Header */}
          <div className="max-w-3xl mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-steel-soft">
              <span>06 // Direct Dispatch</span>
            </div>
            <h2 className="section-display-title font-display font-bold text-white tracking-tight">
              Let&apos;s Build <span className="text-steel">Together</span>
            </h2>
            <div className="h-[2px] w-16 bg-gradient-to-r from-steel to-transparent" />
            <p className="text-ink-muted text-sm sm:text-base max-w-2xl">
              Open for full-stack roles, internships, and collaborative engineering builds.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Direct Dispatch Channels */}
            <div className="lg:col-span-5">
              <div className="blueprint-surface corner-ticks rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-steel/20">
                  <div>
                    <h3 className="text-lg font-bold text-white font-heading">Channel Matrix</h3>
                    <p className="text-xs text-ink-muted mt-0.5">
                      Direct routes for fast engineering collaboration.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slatebg-950 border border-steel/30 text-[11px] font-mono text-steel-soft shrink-0">
                    <Clock className="w-3 h-3 text-steel" aria-hidden="true" />
                    &lt; 24h
                  </span>
                </div>

                <div className="space-y-3.5">
                  {/* Email */}
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slatebg-950 border border-steel/20">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-lg bg-slatebg-800 border border-steel/40 flex items-center justify-center text-steel shrink-0">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-[11px] font-mono uppercase text-ink-muted">Email</p>
                        <a
                          href={`mailto:${personal.email}`}
                          className="text-xs sm:text-sm font-semibold text-white hover:text-steel hover:underline transition-colors truncate block"
                        >
                          {personal.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(personal.email, 'email')}
                      className="min-w-[40px] min-h-[40px] rounded-lg bg-slatebg-800 hover:bg-slatebg-700 border border-steel/30 text-ink-secondary hover:text-white flex items-center justify-center transition-colors shrink-0"
                      aria-label={copiedField === 'email' ? 'Email copied' : 'Copy email address'}
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-4 h-4 text-steel" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slatebg-950 border border-steel/20">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-lg bg-slatebg-800 border border-steel/40 flex items-center justify-center text-steel shrink-0">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-[11px] font-mono uppercase text-ink-muted">Phone</p>
                        <a
                          href={`tel:${personal.rawPhone}`}
                          className="text-xs sm:text-sm font-semibold text-white hover:text-steel hover:underline transition-colors truncate block"
                        >
                          {personal.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(personal.rawPhone, 'phone')}
                      className="min-w-[40px] min-h-[40px] rounded-lg bg-slatebg-800 hover:bg-slatebg-700 border border-steel/30 text-ink-secondary hover:text-white flex items-center justify-center transition-colors shrink-0"
                      aria-label={copiedField === 'phone' ? 'Phone copied' : 'Copy phone number'}
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-4 h-4 text-steel" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slatebg-950 border border-steel/20">
                    <div className="w-10 h-10 rounded-lg bg-slatebg-800 border border-steel/40 flex items-center justify-center text-steel shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase text-ink-muted">
                        Location • 21.76°N 72.15°E
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white">
                        {personal.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Live region for clipboard copy confirmation */}
                <div className="sr-only" aria-live="polite">
                  {copiedField === 'email' && 'Email address copied to clipboard.'}
                  {copiedField === 'phone' && 'Phone number copied to clipboard.'}
                </div>

                {/* Social Profiles */}
                <div className="pt-2">
                  <p className="text-[11px] font-mono uppercase text-ink-muted mb-3">
                    External Profiles
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 p-3 rounded-xl bg-slatebg-800 border border-steel/45 hover:border-steel hover:bg-steel text-white hover:text-steel-ink transition-colors text-xs font-mono"
                    >
                      <LinkedinIcon className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 p-3 rounded-xl bg-slatebg-800 border border-steel/45 hover:border-steel hover:bg-steel text-white hover:text-steel-ink transition-colors text-xs font-mono"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Accessible Dispatch Form */}
            <div className="lg:col-span-7">
              <div className="blueprint-surface rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white font-heading">Transmit a Message</h3>
                  <p id="contact-form-hint" className="text-xs sm:text-sm text-ink-muted mt-1">
                    Fields marked with * are required. Submits directly via your email client.
                  </p>
                </div>

                <div aria-live="polite" className="mb-4">
                  {status.message && (
                    <div
                      role={status.type === 'error' ? 'alert' : 'status'}
                      className={`p-4 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 border ${
                        status.type === 'success'
                          ? 'bg-slatebg-800 border-steel text-white'
                          : 'bg-steel border-steel text-steel-ink font-semibold'
                      }`}
                    >
                      {status.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-steel shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-steel-ink shrink-0" aria-hidden="true" />
                      )}
                      <span>{status.message}</span>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" aria-describedby="contact-form-hint">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-xs font-mono text-ink-secondary">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Alex Smith"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slatebg-950 border border-steel/25 focus:border-steel text-white placeholder:text-ink-muted text-sm outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-mono text-ink-secondary">
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. alex@company.com"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slatebg-950 border border-steel/25 focus:border-steel text-white placeholder:text-ink-muted text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-ink-secondary">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Internship Inquiry / Project Build / Role"
                      className="w-full px-4 py-3 rounded-xl bg-slatebg-950 border border-steel/25 focus:border-steel text-white placeholder:text-ink-muted text-sm outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-mono text-ink-secondary">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your team, role, or project..."
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slatebg-950 border border-steel/25 focus:border-steel text-white placeholder:text-ink-muted text-sm outline-none transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-steel hover:bg-steel-hover text-steel-ink font-bold shadow-sm active:scale-[0.99] transition-all disabled:opacity-50 text-sm"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{isSubmitting ? 'Preparing Dispatch...' : 'Send Message'}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
