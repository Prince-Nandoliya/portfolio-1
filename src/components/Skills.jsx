import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, MousePointerClick } from 'lucide-react';
import Reveal from './Reveal';

function SkillBrandIcon({ id }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61dafb" />
          <g fill="none" stroke="#61dafb" strokeWidth="1.7">
            <ellipse cx="16" cy="16" rx="12" ry="4.6" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#f7df1e" />
          <path
            fill="#11161d"
            d="M17.5 23.2c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.3-1.8 3.5-4.2 3.5-2.3 0-3.8-1.1-4.6-2.6l2.1-1.3zm-7.1.2c.4.7.8 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.7-3.7 3.7-2 0-3.1-1-3.7-2.3l2-1.2z"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path fill="#e34f26" d="M5 3h22l-2 22.5L16 28l-9-2.5L5 3z" />
          <path fill="#ef652a" d="M16 5v21l7.2-2L24.8 5H16z" />
          <path
            fill="#ffffff"
            d="M16 12.5H11.8l-.3-3H16V7H8.8l.8 8.5H16v-3zm0 7.6l-3.4-.9-.2-2.4H9.6l.4 4.6 6 1.7v-3z"
          />
          <path
            fill="#ebebeb"
            d="M16 12.5v3h3.6l-.3 3.7-3.3.9v3l6-1.7.8-8.9H16zm0-5.5v2.5h7l.2-2.5H16z"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path fill="#1572b6" d="M5 3h22l-2 22.5L16 28l-9-2.5L5 3z" />
          <path fill="#33a9dc" d="M16 5v21l7.2-2L24.8 5H16z" />
          <path
            fill="#ffffff"
            d="M16 12.6H9.8l.3 2.8H16v-2.8zm0-5.6H9.2l.3 2.7H16V7zm0 13.1l-3.4-.9-.2-2.3H9.6l.4 4.5 6 1.7v-3z"
          />
          <path
            fill="#ebebeb"
            d="M16 12.6v2.8h3.5l-.3 3.8-3.2.9v3l6-1.7.9-8.8H16zm0-5.6v2.7h6.9l-.2-2.7H16z"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path
            fill="#38bdf8"
            d="M16 7.5c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1.1 2.6 2 1.3 1.4 2.9 3 6.3 3 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1.1-2.6-2-1.3-1.4-2.9-3-6.3-3zM9.1 16c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.9-2 1.1.3 1.8 1.1 2.6 2 1.3 1.4 2.9 3 6.3 3 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.9 2-1.1-.3-1.8-1.1-2.6-2-1.3-1.4-2.9-3-6.3-3z"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path fill="#539e43" d="M16 3l11.2 6.5v13L16 29 4.8 22.5v-13L16 3z" />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize="14"
            fontWeight="600"
            fontFamily="sans-serif"
          >
            ex
          </text>
        </svg>
      );
    case 'jwt':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <g strokeWidth="2.4" strokeLinecap="round">
            <line x1="16" y1="4" x2="16" y2="11" stroke="#ffffff" />
            <line x1="16" y1="21" x2="16" y2="28" stroke="#ffffff" />
            <line x1="5.6" y1="10" x2="11.7" y2="13.5" stroke="#d63aff" />
            <line x1="20.3" y1="18.5" x2="26.4" y2="22" stroke="#d63aff" />
            <line x1="5.6" y1="22" x2="11.7" y2="18.5" stroke="#00f2e6" />
            <line x1="20.3" y1="13.5" x2="26.4" y2="10" stroke="#00f2e6" />
          </g>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path
            fill="#47a248"
            d="M16.2 3.5c-.4 1.6-6.2 6.8-6.2 13.7 0 4.6 2.8 8 5.5 9.4l.5 2.4h.9l.4-2.4c2.8-1.4 5.5-4.8 5.5-9.4 0-6.9-5.8-12.1-6.2-13.7h-.4z"
          />
          <path fill="#a6c49f" d="M16 4.5v22c2.6-1.4 5.1-4.6 5.1-9 0-6.4-4.7-11.2-5.1-13z" opacity="0.35" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <ellipse cx="16" cy="9" rx="9" ry="4" fill="#6ea0d1" />
          <path
            fill="none"
            stroke="#6ea0d1"
            strokeWidth="2"
            d="M7 9v14c0 2.2 4 4 9 4s9-1.8 9-4V9M7 16c0 2.2 4 4 9 4s9-1.8 9-4"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
          <path
            fill="#f05032"
            d="M28.4 14.5L17.5 3.6a2.1 2.1 0 0 0-3 0l-2.3 2.3 2.9 2.9a2.5 2.5 0 0 1 3.1 3.1l2.8 2.8a2.5 2.5 0 1 1-1.5 1.4l-2.6-2.6v6.8a2.5 2.5 0 1 1-2-.1v-6.9a2.5 2.5 0 0 1-1.4-3.3l-2.8-2.9L3.6 14.5a2.1 2.1 0 0 0 0 3l10.9 10.9a2.1 2.1 0 0 0 3 0l10.9-10.9a2.1 2.1 0 0 0 0-3z"
          />
        </svg>
      );
    case 'github':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
  }
}

const FILTER_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
];

const SKILL_CARDS = [
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    badge: 'FRONTEND • CORE STACK',
    level: 'Intermediate • Component Architecture',
    ecosystem: 'React 19, React Router, Hooks, Tailwind CSS & Vite',
    snippet: 'export default function App() { return <Portfolio />; }',
    accent: '#61dafb',
    glow: 'rgba(97, 218, 251, 0.38)',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    badge: 'BACKEND • RUNTIME',
    level: 'Advanced • Async Server Engine',
    ecosystem: 'RESTful APIs, Middleware, File Uploads & Auth Flows',
    snippet: 'app.listen(PORT, () => console.log("API Ready"));',
    accent: '#539e43',
    glow: 'rgba(83, 158, 67, 0.38)',
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    category: 'frontend',
    badge: 'FRONTEND • LANGUAGE',
    level: 'Advanced • Modern JS & DOM',
    ecosystem: 'Async/Await, Fetch APIs, State Logic & Browser Storage',
    snippet: 'const data = await fetch("/api/stack").then(r => r.json());',
    accent: '#f7df1e',
    glow: 'rgba(247, 223, 30, 0.32)',
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    badge: 'BACKEND • FRAMEWORK',
    level: 'Advanced • Routing & Controllers',
    ecosystem: 'Protected Routes, Error Handlers & MVC Architecture',
    snippet: 'router.post("/auth/login", verifyUser, issueToken);',
    accent: '#a8b6c8',
    glow: 'rgba(168, 182, 200, 0.34)',
  },
  {
    id: 'mongodb',
    name: 'MongoDB & Mongoose',
    category: 'database',
    badge: 'DATABASE • NOSQL',
    level: 'Advanced • Document Modeling',
    ecosystem: 'Schemas, Relations, Aggregations & Query Indexing',
    snippet: 'await User.findById(id).select("-password").lean();',
    accent: '#47a248',
    glow: 'rgba(71, 162, 72, 0.38)',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    badge: 'DATABASE • RELATIONAL SQL',
    level: 'Intermediate • Normalized Schemas',
    ecosystem: 'Relational Tables, Foreign Keys & Competition SaaS Data',
    snippet: 'SELECT id, score FROM submissions ORDER BY score DESC;',
    accent: '#6ea0d1',
    glow: 'rgba(110, 160, 209, 0.42)',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    badge: 'FRONTEND • SEMANTICS',
    level: 'Expert • Accessible Markup',
    ecosystem: 'Semantic Landmarks, Forms, Native Dialogs & SEO Structure',
    snippet: '<main><section aria-labelledby="skills">...</section></main>',
    accent: '#e34f26',
    glow: 'rgba(227, 79, 38, 0.38)',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    badge: 'FRONTEND • STYLING',
    level: 'Expert • Responsive Layouts',
    ecosystem: 'Grid, Flexbox, Custom Properties, Animations & Bootstrap 5',
    snippet: 'display: grid; grid-template-columns: repeat(auto-fit, 1fr);',
    accent: '#33a9dc',
    glow: 'rgba(51, 169, 220, 0.38)',
  },
  {
    id: 'jwt',
    name: 'JWT Auth & Security',
    category: 'backend',
    badge: 'BACKEND • SECURITY',
    level: 'Advanced • RBAC & Hashing',
    ecosystem: 'JSON Web Tokens, Bcrypt Password Hashing & Role Guards',
    snippet: 'jwt.verify(token, process.env.JWT_SECRET);',
    accent: '#d63aff',
    glow: 'rgba(214, 58, 255, 0.35)',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'tools',
    badge: 'TOOLS • WORKFLOW',
    level: 'Advanced • Version Control & AI',
    ecosystem: 'Git, GitHub (42+ Repos), VS Code, Postman & AI Tooling',
    snippet: 'git commit -m "feat: ship resilient full-stack module"',
    accent: '#f05032',
    glow: 'rgba(240, 80, 50, 0.36)',
  },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef(null);

  const visibleCards =
    activeFilter === 'all'
      ? SKILL_CARDS
      : SKILL_CARDS.filter((c) => c.category === activeFilter);

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleCards.length - 1));
  const currentCard = visibleCards[safeIndex] || visibleCards[0];

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setActiveIndex(0);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? visibleCards.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev >= visibleCards.length - 1 ? 0 : prev + 1));
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-steel-soft">
              <span>02 // Interactive Stack Deck</span>
            </div>
            <h2 className="section-display-title font-display font-bold text-white tracking-tight">
              Skills &amp; <span className="text-steel">Tech Ecosystem</span>
            </h2>
            <p className="text-ink-muted text-sm sm:text-base">
              Browse the fanned technology deck to inspect core capabilities and project ecosystems.
            </p>
          </div>

          {/* Bracketed Filter Bar */}
          <div
            role="group"
            aria-label="Filter skill cards by category"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-8"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-mono transition-all border ${
                    selected
                      ? 'bg-steel/20 border-steel text-white font-semibold shadow-[0_0_16px_rgba(110,160,209,0.28)]'
                      : 'bg-slatebg-950/80 border-steel/25 text-ink-muted hover:text-white hover:border-steel/60'
                  }`}
                >
                  [ {tab.label} ]
                </button>
              );
            })}
          </div>

          {/* Interactive Fanned Card Deck Stage */}
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            aria-label="Interactive skill cards deck. Use Left and Right arrow keys or swipe to browse."
            className="relative rounded-3xl skill-deck-stage px-4 sm:px-8 py-10 sm:py-12 overflow-hidden focus-visible:outline-steel"
            style={{ touchAction: 'pan-y' }}
          >
            <div className="flex items-center justify-between gap-2 sm:gap-6">
              {/* Previous Button */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous skill card"
                className="z-40 min-w-[44px] min-h-[44px] rounded-xl bg-slatebg-800/90 hover:bg-slatebg-700 border border-steel/45 hover:border-steel text-white flex items-center justify-center transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Stacked & Fanned Deck Viewport */}
              <div className="relative flex-1 min-h-[430px] sm:min-h-[460px] flex items-center justify-center">
                {visibleCards.map((card, idx) => {
                  // Circular offset so cards always fan cleanly behind to the left
                  const rawDiff =
                    (idx - safeIndex + visibleCards.length) % visibleCards.length;
                  const isFront = rawDiff === 0;
                  const isBehind = rawDiff > 0 && rawDiff <= 4;

                  if (!isFront && !isBehind) return null;

                  const shiftX = isFront ? 0 : -rawDiff * 42;
                  const shiftY = isFront ? 0 : -rawDiff * 7;
                  const rotateDeg = isFront ? 1.5 : -rawDiff * 4.2;
                  const scale = isFront ? 1 : 1 - rawDiff * 0.045;
                  const zIndex = 30 - rawDiff * 5;
                  const opacity = isFront ? 1 : Math.max(0.45, 1 - rawDiff * 0.14);

                  return (
                    <div
                      key={card.id}
                      onClick={() => !isFront && setActiveIndex(idx)}
                      style={{
                        zIndex,
                        opacity,
                        transform: `translate3d(${shiftX}px, ${shiftY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                        borderColor: card.accent,
                        boxShadow: isFront
                          ? `0 0 38px ${card.glow}, 0 24px 50px rgba(8, 12, 18, 0.85)`
                          : `0 14px 32px rgba(8, 12, 18, 0.75)`,
                      }}
                      className={`skill-deck-card skill-card-grid-bg absolute w-[280px] sm:w-[355px] rounded-2xl bg-slatebg-900/95 backdrop-blur-xl border-2 p-5 sm:p-6 select-none ${
                        isFront ? 'cursor-default' : 'cursor-pointer hover:brightness-110'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-start gap-3.5 mb-4">
                        <div
                          className="w-12 h-12 rounded-xl bg-slatebg-950 border flex items-center justify-center shrink-0"
                          style={{
                            borderColor: `${card.accent}88`,
                            boxShadow: `0 0 16px ${card.glow}`,
                          }}
                        >
                          <SkillBrandIcon id={card.id} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg sm:text-xl font-bold text-white font-heading truncate">
                            {card.name}
                          </h3>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded bg-slatebg-950/90 border border-steel/25 text-[10px] font-mono text-ink-secondary uppercase tracking-wider">
                            {card.badge}
                          </span>
                        </div>
                      </div>

                      {/* Proficiency & Ecosystem */}
                      <div className="space-y-3 text-left">
                        <div>
                          <div className="text-xs font-semibold text-white">Focus &amp; Depth</div>
                          <div className="text-xs text-ink-secondary mt-0.5">{card.level}</div>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-white">
                            Ecosystem &amp; Capabilities
                          </div>
                          <div className="text-xs text-ink-muted leading-relaxed mt-0.5">
                            {card.ecosystem}
                          </div>
                        </div>
                      </div>

                      {/* Mini Code Preview Window */}
                      <div className="mt-4 rounded-xl bg-slatebg-950/95 border border-steel/25 p-3">
                        <div className="flex items-center gap-1.5 mb-2">
                          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                          <span className="ml-auto text-[10px] font-mono text-ink-muted">
                            stack.tsx
                          </span>
                        </div>
                        <div className="grid grid-cols-12 gap-2 items-center">
                          <code
                            className="col-span-8 text-[10px] font-mono leading-snug break-all"
                            style={{ color: card.accent }}
                          >
                            {card.snippet}
                          </code>
                          <div
                            className="col-span-4 h-11 rounded-lg border flex flex-col justify-center gap-1 p-1.5 bg-slatebg-900/90"
                            style={{ borderColor: `${card.accent}55` }}
                            aria-hidden="true"
                          >
                            <span
                              className="h-1.5 w-full rounded-full opacity-75"
                              style={{ backgroundColor: card.accent }}
                            />
                            <span className="h-1.5 w-2/3 rounded-full bg-slatebg-700" />
                          </div>
                        </div>
                      </div>

                      {/* Bottom CTA */}
                      <div className="mt-4">
                        <a
                          href="#projects"
                          className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-slatebg-950/90 hover:bg-steel text-white hover:text-steel-ink font-semibold text-xs sm:text-sm border transition-colors"
                          style={{ borderColor: card.accent }}
                        >
                          View Projects
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Controls + Counter */}
              <div className="z-40 flex flex-col items-center gap-3 shrink-0">
                <p className="hidden lg:block text-[11px] font-mono text-ink-muted text-center max-w-[110px] leading-relaxed">
                  Swipe / Click to Flip &amp; Browse
                </p>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next skill card"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-slatebg-800/90 hover:bg-slatebg-700 border border-steel/45 hover:border-steel text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <div className="text-xs font-mono text-ink-secondary tabular-nums">
                  {safeIndex + 1} / {visibleCards.length}
                </div>
                <MousePointerClick className="hidden sm:block w-4 h-4 text-steel-soft" aria-hidden="true" />
              </div>
            </div>

            {/* Bottom Active Card Readout */}
            <div className="mt-6 pt-4 border-t border-steel/15 text-center text-xs sm:text-sm font-mono text-ink-muted">
              Active Card:{' '}
              <span className="text-white font-semibold">{currentCard?.name}</span>
              <span className="text-steel mx-2.5">|</span>
              <span>
                Click or swipe to browse {Math.max(0, visibleCards.length - 1)} more tech stacks
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
