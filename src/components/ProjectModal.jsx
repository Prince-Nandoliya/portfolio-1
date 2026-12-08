import React, { useEffect, useRef, useCallback } from 'react';
import { CheckCircle2, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon, ProjectIcon } from './Icons';

let supportsDisplayTransitionCache;

function canTransitionDisplay() {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  if (getComputedStyle(probe).display !== 'block') {
    probe.remove();
    supportsDisplayTransitionCache = false;
    return false;
  }
  probe.style.display = 'none';
  supportsDisplayTransitionCache = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

/**
 * Accessible native <dialog> modal for project architecture inspection.
 * Uses showModal() + @starting-style / transition-behavior: allow-discrete
 * with cross-browser exit animation fallback.
 */
export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  const closeWithAnimation = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 400)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
    onClose();
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e) => {
      e.preventDefault();
      closeWithAnimation();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [closeWithAnimation]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeWithAnimation();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-labelledby={project ? `project-dialog-title-${project.id}` : undefined}
      className="project-dialog rounded-2xl w-full shadow-2xl"
    >
      {project && (
        <div className="blueprint-surface corner-ticks rounded-2xl p-6 sm:p-8 space-y-6 max-h-[88dvh] overflow-y-auto text-left">
          <div className="flex items-start justify-between gap-4 border-b border-steel/20 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-slatebg-800 border border-steel/40 flex items-center justify-center shrink-0">
                <ProjectIcon id={project.id} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-steel-soft uppercase tracking-widest">
                    {project.category} // {project.badge}
                  </span>
                </div>
                <h2
                  id={`project-dialog-title-${project.id}`}
                  className="text-xl sm:text-2xl font-bold text-white font-heading mt-0.5"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={closeWithAnimation}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-slatebg-800 border border-steel/35 text-ink-secondary hover:text-white hover:border-steel flex items-center justify-center transition-colors shrink-0"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>

          <div className="space-y-3">
            <h3 className="text-xs font-mono text-steel-soft font-semibold uppercase tracking-widest">
              Architecture &amp; Core Capabilities
            </h3>
            <ul className="space-y-2.5">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                  <CheckCircle2 className="w-4 h-4 text-steel mt-1 shrink-0" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-mono text-ink-muted uppercase tracking-widest">
              Stack Specification
            </h3>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <li
                  key={i}
                  className="px-3 py-1 rounded-lg bg-slatebg-950 border border-steel/25 text-xs font-mono text-white"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-steel/20 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={closeWithAnimation}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-ink-secondary hover:text-white hover:bg-slatebg-800 transition-colors"
            >
              Close
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-steel hover:bg-steel-hover text-steel-ink font-bold text-sm shadow-sm transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Inspect Repository</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
