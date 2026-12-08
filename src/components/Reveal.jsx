import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal wrapper.
 * Uses native CSS View Timeline when supported; falls back to IntersectionObserver
 * only when native scroll-driven view() timeline is unavailable and motion is allowed.
 */
function shouldShowImmediately() {
  if (typeof window === 'undefined') return true;
  const supportsViewTimeline = Boolean(
    window.CSS?.supports?.('(animation-timeline: view()) and (animation-range: entry)')
  );
  const noReducedMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  return supportsViewTimeline || !noReducedMotion;
}

export default function Reveal({ children, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(shouldShowImmediately);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Tag
      ref={ref}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
