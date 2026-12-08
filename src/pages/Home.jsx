import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import ExperienceTimeline from '../components/ExperienceTimeline';
import GitHubShowcase from '../components/GitHubShowcase';
import Contact from '../components/Contact';

export default function Home({ initialSection }) {
  useEffect(() => {
    if (!initialSection) return;
    const el = document.getElementById(initialSection);
    if (el) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [initialSection]);

  return (
    <div className="pb-12">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ExperienceTimeline />
      <GitHubShowcase />
      <Contact />
    </div>
  );
}
