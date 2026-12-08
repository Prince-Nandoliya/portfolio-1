import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  Mail,
  Phone,
  ArrowRight,
  Download,
  Code2,
  Sparkles,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';

export default function Hero() {
  const { personal, stats } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(personal.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const currentRole = personal.roles[roleIndex];
    let pauseTimer = null;

    const timer = setTimeout(
      () => {
        if (!isDeleting && text === currentRole) {
          pauseTimer = setTimeout(() => setIsDeleting(true), 1600);
        } else if (isDeleting && text === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % personal.roles.length);
        } else {
          setText(
            isDeleting
              ? currentRole.substring(0, text.length - 1)
              : currentRole.substring(0, text.length + 1)
          );
        }
      },
      isDeleting ? 38 : 75
    );

    return () => {
      clearTimeout(timer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [text, isDeleting, roleIndex, personal.roles]);

  const handleResumeDownload = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6ea0d1', '#ffffff', '#323946', '#8cb7e0'],
    });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center overflow-hidden"
    >
      {/* Drafting Grid Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 bg-blueprint-grid opacity-80 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Display & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Eyebrow Telemetry Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slatebg-800/90 border border-steel/30 text-xs font-mono text-ink-secondary backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-steel motion-ambient animate-pulse" />
              <span className="text-steel-soft font-semibold tracking-wider uppercase">00 // Full-Stack Architect</span>
              <span className="text-ink-muted hidden sm:inline">•</span>
              <span className="text-ink-muted hidden sm:inline">Available for Roles</span>
            </div>

            {/* Name & Display Typography */}
            <div className="space-y-3">
              <h1 className="hero-display-title font-display font-bold tracking-tight text-white">
                <span className="block">Hi, I Am</span>
                <span className="block">Prince Nandoliya</span>
              </h1>

              {/* Role Subtitle Line matching reference */}
              <div className="min-h-[2.5rem] flex items-center justify-center lg:justify-start gap-1.5 text-xl sm:text-[1.75rem] leading-[1.25] font-heading pt-1">
                <span className="text-steel font-semibold">{text}</span>
                <span
                  aria-hidden="true"
                  className="w-[2px] h-7 sm:h-8 bg-steel motion-ambient animate-pulse inline-block"
                />
              </div>
            </div>

            {/* Bio Summary */}
            <p className="text-ink-secondary text-[0.95rem] sm:text-base max-w-[58ch] mx-auto lg:mx-0 leading-[1.65]">
              Full Stack Developer trained at{' '}
              <span className="text-white font-semibold">Red &amp; White Skill Education</span> and
              pursuing BCA at{' '}
              <span className="text-white font-semibold">Surendranagar University</span>. Engineering
              resilient REST APIs and accessible web interfaces with{' '}
              <span className="text-steel font-semibold">React</span>,{' '}
              <span className="text-steel font-semibold">Node.js</span>,{' '}
              <span className="text-steel font-semibold">MongoDB</span>, and{' '}
              <span className="text-steel font-semibold">PostgreSQL</span>.
            </p>

            {/* Spec Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-mono text-ink-secondary">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slatebg-800 border border-steel/25">
                <MapPin className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
                <span>Bhavnagar, IN</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slatebg-800 border border-steel/25">
                <Code2 className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
                <span>MERN + SQL</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slatebg-800 border border-steel/25">
                <Sparkles className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
                <span>AI-Augmented Workflow</span>
              </span>
            </div>

            {/* Primary Action Cluster */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-steel hover:bg-steel-hover text-steel-ink font-bold text-sm shadow-sm active:scale-[0.98] transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="/PrinceResume.pdf"
                download="Prince_Nandoliya_Resume.pdf"
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slatebg-800 hover:bg-slatebg-700 border border-steel/40 hover:border-steel text-white font-semibold text-sm transition-all"
              >
                <Download className="w-4 h-4 text-steel" aria-hidden="true" />
                <span>Resume.pdf</span>
              </a>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="min-w-[44px] min-h-[44px] rounded-full bg-slatebg-800 border border-steel/60 text-white hover:bg-steel hover:text-steel-ink hover:border-steel flex items-center justify-center transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="min-w-[44px] min-h-[44px] rounded-full bg-slatebg-800 border border-steel/60 text-white hover:bg-steel hover:text-steel-ink hover:border-steel flex items-center justify-center transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="min-w-[44px] min-h-[44px] rounded-full bg-slatebg-800 border border-steel/60 text-white hover:bg-steel hover:text-steel-ink hover:border-steel flex items-center justify-center transition-colors"
                aria-label="Send Email"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href={`tel:${personal.rawPhone}`}
                className="min-w-[44px] min-h-[44px] rounded-full bg-slatebg-800 border border-steel/60 text-white hover:bg-steel hover:text-steel-ink hover:border-steel flex items-center justify-center transition-colors"
                aria-label="Phone Call"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Simple Framed Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[330px] sm:max-w-[370px] p-3 sm:p-3.5 rounded-3xl bg-slatebg-950/85 border border-steel/15 shadow-[0_24px_60px_-15px_rgba(10,13,18,0.85)]">
              <div className="relative aspect-[4/4.8] w-full rounded-2xl overflow-hidden bg-slatebg-900">
                {!imgFailed ? (
                  <img
                    src={personal.avatar}
                    alt="Prince Nandoliya portrait"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-display text-6xl font-extrabold text-steel">
                      PN
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Metric Strip */}
        <div className="mt-16 blueprint-surface rounded-2xl border border-steel/25 overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-steel/20">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 flex flex-col items-center md:items-start justify-between gap-1 hover:bg-slatebg-800/50 transition-colors"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-steel-soft">
                  0{idx + 1} // {stat.suffix}
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold font-display text-white tabular-nums mt-0.5">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-ink-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-ink-muted hover:text-steel transition-colors"
            aria-label="Scroll to About section"
          >
            <span>Scroll Blueprint</span>
            <ChevronDown className="w-4 h-4 text-steel motion-ambient animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
