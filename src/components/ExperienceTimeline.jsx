import React from 'react';
import { portfolioData } from '../data/portfolioData';
import {
  GraduationCap,
  Briefcase,
  Award,
  Trophy,
  Calendar,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import Reveal from './Reveal';

export default function ExperienceTimeline() {
  const { education, certifications } = portfolioData;

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Header */}
          <div className="max-w-3xl mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-steel-soft">
              <span>04 // Academic &amp; Training Path</span>
            </div>
            <h2 className="section-display-title font-display font-bold text-white tracking-tight">
              Learning Journey &amp;{' '}
              <span className="text-steel">Credentials</span>
            </h2>
            <div className="h-[2px] w-16 bg-gradient-to-r from-steel to-transparent" />
            <p className="text-ink-muted text-sm sm:text-base max-w-2xl">
              Computer science degree fundamentals paired with intensive full-stack engineering mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Education & Training Timeline */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-steel" aria-hidden="true" />
                <span>Education &amp; Industry Training</span>
              </h3>

              <div className="relative pl-7 border-l border-steel/35 space-y-8">
                {education.map((item, index) => (
                  <div key={index} className="relative group">
                    {/* Milestone Node */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[35px] top-6 w-4 h-4 rounded-full bg-slatebg-900 border-2 border-steel flex items-center justify-center shadow-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-steel" />
                    </div>

                    {/* Milestone Card */}
                    <div className="blueprint-card corner-ticks rounded-2xl p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-md bg-slatebg-950 text-ink-secondary border border-steel/25">
                          <Calendar className="w-3 h-3 text-steel" aria-hidden="true" />
                          <span>{item.period}</span>
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-steel text-steel-ink font-semibold border border-steel">
                          {item.badge}
                        </span>
                      </div>

                      <h4 className="text-lg font-bold text-white font-heading">
                        {item.degree}
                      </h4>

                      <div className="text-sm font-medium text-ink-secondary flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-steel shrink-0" aria-hidden="true" />
                        <span>{item.institution}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Certifications & Philosophy */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2.5">
                <Award className="w-5 h-5 text-steel" aria-hidden="true" />
                <span>Certificates &amp; Milestones</span>
              </h3>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="blueprint-card rounded-2xl p-6 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-slatebg-800 border border-steel/40 flex items-center justify-center text-steel shrink-0">
                        {cert.icon === 'award' ? (
                          <Award className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <Trophy className="w-5 h-5" aria-hidden="true" />
                        )}
                      </div>

                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-base font-bold text-white font-heading">
                            {cert.title}
                          </h4>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slatebg-950 text-ink-secondary border border-steel/25">
                            {cert.date}
                          </span>
                        </div>

                        <p className="text-xs font-medium text-ink-secondary">{cert.issuer}</p>
                        <p className="text-xs text-ink-muted leading-relaxed pt-1">
                          {cert.description}
                        </p>

                        <div className="pt-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-steel-soft font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
                            <span>{cert.type}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Engineering Mindset Quote */}
                <div className="blueprint-surface corner-ticks rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-steel-soft text-xs font-mono font-semibold uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5 text-steel" aria-hidden="true" />
                    <span>Engineering Ethos</span>
                  </div>
                  <blockquote className="text-xs sm:text-sm text-ink-secondary italic leading-relaxed">
                    &ldquo;Continuous learning is not optional in software engineering; every bug
                    solved and every system shipped compounds architectural intuition.&rdquo;
                  </blockquote>
                  <div className="text-[11px] text-steel-soft font-mono font-semibold text-right">
                    — Prince Nandoliya
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
