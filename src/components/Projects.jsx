import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon, ProjectIcon } from './Icons';
import Reveal from './Reveal';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ['All', 'Backend', 'Frontend'];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category.toLowerCase() === activeFilter.toLowerCase());

  const getCount = (filter) =>
    filter === 'All'
      ? projects.length
      : projects.filter((p) => p.category.toLowerCase() === filter.toLowerCase()).length;

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-steel-soft">
                <span>03 // Engineered Systems</span>
              </div>
              <h2 className="section-display-title font-display font-bold text-white tracking-tight">
                Crafted Projects &amp;{' '}
                <span className="text-steel">Repositories</span>
              </h2>
              <div className="h-[2px] w-16 bg-gradient-to-r from-steel to-transparent" />
              <p className="text-ink-muted text-sm sm:text-base">
                Production-minded backends, interactive storefronts, and algorithmic challenges.
              </p>
            </div>

            {/* Filter Pills */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-slatebg-950 border border-steel/25 self-start md:self-auto"
            >
              {filters.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                      active
                        ? 'bg-steel text-steel-ink font-bold shadow-sm'
                        : 'text-ink-secondary hover:text-white hover:bg-slatebg-800/80'
                    }`}
                  >
                    <span>{filter}</span>
                    <span
                      className={`text-[11px] font-mono tabular-nums ${
                        active ? 'text-steel-ink/80' : 'text-steel-soft'
                      }`}
                    >
                      ({getCount(filter)})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group blueprint-card rounded-2xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-steel/20">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-slatebg-800 border border-steel/40 flex items-center justify-center group-hover:border-steel transition-colors">
                        <ProjectIcon id={project.id} />
                      </div>
                      <span className="text-[11px] font-mono text-steel-soft">
                        PRJ-0{idx + 1}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slatebg-950 text-ink-secondary border border-steel/25">
                      {project.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white font-heading group-hover:text-steel-soft group-hover:underline decoration-steel underline-offset-4 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-ink-muted text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Key Features */}
                  <ul className="space-y-1.5 text-xs text-ink-secondary">
                    {project.features.slice(0, 2).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-steel mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <ul className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech, i) => (
                      <li
                        key={i}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slatebg-950 text-ink-secondary border border-steel/20"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Actions */}
                <div className="pt-4 border-t border-steel/20 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-steel-soft hover:text-white transition-colors py-1"
                  >
                    <span>Inspect Specs</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slatebg-800 hover:bg-steel text-white hover:text-steel-ink text-xs font-mono border border-steel/40 hover:border-steel transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Native Accessible Top-Layer Dialog */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
