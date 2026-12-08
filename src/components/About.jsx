import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Code, Cpu, Globe2, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function About() {
  const { about } = portfolioData;

  const pipelineNodes = [
    { step: '01', layer: 'Client Layer', tech: 'React 19 + Tailwind' },
    { step: '02', layer: 'API Gateway', tech: 'Node.js + Express' },
    { step: '03', layer: 'Security', tech: 'JWT + Bcrypt' },
    { step: '04', layer: 'Persistence', tech: 'MongoDB / Postgres' },
  ];

  const getHighlightIcon = (idx) => {
    switch (idx) {
      case 0:
        return <Code className="w-5 h-5 text-steel" aria-hidden="true" />;
      case 1:
        return <Layers className="w-5 h-5 text-steel" aria-hidden="true" />;
      case 2:
        return <ShieldCheck className="w-5 h-5 text-steel" aria-hidden="true" />;
      default:
        return <Cpu className="w-5 h-5 text-steel" aria-hidden="true" />;
    }
  };

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Header */}
          <div className="max-w-3xl mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-steel-soft">
              <span>01 // Engineering Identity</span>
            </div>
            <h2 className="section-display-title font-display font-bold text-white tracking-tight">
              Bridging CS Theory &amp;{' '}
              <span className="text-steel">Production Systems</span>
            </h2>
            <div className="h-[2px] w-16 bg-gradient-to-r from-steel to-transparent" />
            <p className="text-ink-muted text-sm sm:text-base max-w-2xl">
              Designing clean architectures across the full stack — from responsive interfaces to authenticated data pipelines.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Narrative Card */}
            <div className="lg:col-span-6 flex">
              <div className="w-full p-7 sm:p-9 rounded-2xl blueprint-surface corner-ticks flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-steel-soft font-semibold">
                      Profile // Narrative
                    </span>
                    <span className="text-[11px] font-mono text-ink-muted">BHAVNAGAR, GJ</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                    Software Craftsman on an Accelerated Build Path
                  </h3>

                  <p className="text-ink-secondary leading-relaxed text-sm sm:text-base">
                    {about.story}
                  </p>

                  <p className="text-ink-muted leading-relaxed text-sm sm:text-base">
                    My workflow unites formal computer science at{' '}
                    <strong className="text-white">Surendranagar University</strong> with hands-on
                    full-stack engineering at{' '}
                    <strong className="text-white">Red &amp; White Multimedia Education</strong>—shipping
                    role-guarded APIs, relational/document schemas, and crisp user experiences.
                  </p>
                </div>

                {/* Languages Spoken */}
                <div className="pt-5 border-t border-steel/20 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-ink-muted">
                    <Globe2 className="w-4 h-4 text-steel" aria-hidden="true" />
                    <span>Languages</span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {about.languages.map((lang, idx) => (
                      <li
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-slatebg-950 border border-steel/25 text-xs font-mono text-ink-secondary"
                      >
                        {lang}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right 2x2 Architectural Pillars */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.highlights.map((h, i) => (
                <div
                  key={i}
                  className="blueprint-card rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-slatebg-800 border border-steel/40 flex items-center justify-center">
                        {getHighlightIcon(i)}
                      </div>
                      <span className="text-[11px] font-mono text-steel-soft">0{i + 1}</span>
                    </div>
                    <h4 className="text-base font-bold text-white font-heading">{h.title}</h4>
                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* End-to-End Request Architecture Flow */}
          <div className="mt-6 p-5 sm:p-6 rounded-2xl blueprint-surface border border-steel/25">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-mono uppercase tracking-widest text-steel-soft font-semibold">
                Typical System Blueprint
              </span>
              <span className="text-[11px] font-mono text-ink-muted">
                End-to-End Delivery Pipeline
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {pipelineNodes.map((node, i) => (
                <div
                  key={node.step}
                  className="relative flex items-center justify-between p-3.5 rounded-xl bg-slatebg-950 border border-steel/25 hover:border-steel transition-colors"
                >
                  <div>
                    <div className="text-[10px] font-mono text-steel-soft uppercase tracking-wider">
                      {node.step} // {node.layer}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white mt-0.5 font-heading">
                      {node.tech}
                    </div>
                  </div>
                  {i < pipelineNodes.length - 1 && (
                    <ArrowRight
                      className="w-4 h-4 text-steel hidden lg:block shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
