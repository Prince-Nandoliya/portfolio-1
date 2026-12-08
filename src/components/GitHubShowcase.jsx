import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import Reveal from './Reveal';

export default function GitHubShowcase() {
  const { githubActivity } = portfolioData;

  const topRepos = [
    {
      name: 'node-js',
      description:
        'Node.js core backend architectures, JWT authentication, protected routes & API controllers.',
      language: 'JavaScript',
      langColor: '#6ea0d1',
      url: 'https://github.com/Prince-Nandoliya/node-js',
    },
    {
      name: 'React',
      description:
        'Modern React.js applications, state management paradigms, and reusable component systems.',
      language: 'JavaScript',
      langColor: '#6ea0d1',
      url: 'https://github.com/Prince-Nandoliya/React',
    },
    {
      name: 'Javascript',
      description:
        'Vanilla JavaScript algorithms, DOM-driven interactive web applications & e-commerce suite.',
      language: 'JavaScript',
      langColor: '#6ea0d1',
      url: 'https://github.com/Prince-Nandoliya/Javascript',
    },
    {
      name: 'TechWar2026',
      description:
        'Algorithmic tournament solutions, data structures & competitive programming in C.',
      language: 'C',
      langColor: '#8cb7e0',
      url: 'https://github.com/Prince-Nandoliya/TechWar2026',
    },
    {
      name: 'BMW-website',
      description:
        'Responsive luxury automotive showcase website crafted with modern HTML, CSS & Bootstrap.',
      language: 'HTML / CSS',
      langColor: '#a8b6c8',
      url: 'https://github.com/Prince-Nandoliya/BMW-website',
    },
    {
      name: 'Number-Guessing-Game',
      description:
        'Interactive browser game with difficulty adjustments, dynamic state, and score persistence.',
      language: 'JavaScript',
      langColor: '#6ea0d1',
      url: 'https://github.com/Prince-Nandoliya/Number-Guessing-Game',
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="p-7 sm:p-10 rounded-2xl blueprint-surface corner-ticks">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-10 pb-8 border-b border-steel/20">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-steel-soft">
                  <GithubIcon className="w-4 h-4 text-steel" />
                  <span>05 // github.com/{githubActivity.username}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                  Open Source &amp;{' '}
                  <span className="text-steel">Code Repositories</span>
                </h2>

                <p className="text-ink-muted text-sm max-w-xl">
                  Consistent engineering activity across{' '}
                  <strong className="text-white">{githubActivity.totalRepos}+ public repositories</strong>{' '}
                  covering full-stack MERN services, JavaScript apps, and C algorithms.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="px-5 py-3 rounded-xl bg-slatebg-950 border border-steel/25 text-center">
                  <div className="text-2xl font-bold text-steel font-mono tabular-nums">
                    {githubActivity.totalRepos}+
                  </div>
                  <div className="text-[11px] text-ink-muted uppercase font-mono">Public Repos</div>
                </div>

                <a
                  href={githubActivity.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-steel hover:bg-steel-hover text-steel-ink font-bold text-sm transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-steel-ink" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="w-4 h-4 text-steel-ink/80" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {topRepos.map((repo, i) => (
                <a
                  key={i}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group p-5 rounded-xl bg-slatebg-950 border border-steel/20 hover:border-steel transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-steel" aria-hidden="true" />
                        <span className="text-sm font-bold text-white font-mono group-hover:text-steel-soft group-hover:underline underline-offset-4">
                          {repo.name}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-ink-muted group-hover:text-steel transition-colors"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed">
                      {repo.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-3 border-t border-steel/15 text-ink-muted font-mono">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ backgroundColor: repo.langColor }}
                        aria-hidden="true"
                      />
                      <span>{repo.language}</span>
                    </div>
                    <span className="text-[11px] text-ink-muted">Public</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
