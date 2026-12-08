import React, { useEffect, useRef } from 'react';

/**
 * Ambient architectural coordinate mesh canvas.
 * Renders subtle drafting nodes and a gentle pointer spotlight while
 * honoring `prefers-reduced-motion: reduce`.
 */
export default function AmbientBlueprint() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = null;
    const pointer = { x: width * 0.5, y: height * 0.35, active: false };

    const gap = 64;
    let time = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (prefersReduced) {
        drawFrame(0);
      }
    };

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height);

      // Soft steel-blue spotlight following cursor
      const spotX = pointer.active ? pointer.x : width * 0.52;
      const spotY = pointer.active ? pointer.y : height * 0.3;
      const glow = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, 360);
      glow.addColorStop(0, 'rgba(110, 160, 209, 0.09)');
      glow.addColorStop(0.5, 'rgba(110, 160, 209, 0.03)');
      glow.addColorStop(1, 'rgba(31, 36, 45, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Subtle coordinate crosshairs at intersections
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * gap;
          const y = r * gap;
          const dx = x - spotX;
          const dy = y - spotY;
          const dist = Math.hypot(dx, dy);

          // Gentle pulse wave across grid nodes
          const pulse = prefersReduced
            ? 0.25
            : 0.2 + 0.2 * Math.sin(t * 0.015 + c * 0.45 + r * 0.35);

          const proximity = Math.max(0, 1 - dist / 260);
          const alpha = Math.min(0.42, 0.06 + proximity * 0.28 + pulse * 0.06);

          if (proximity > 0.15) {
            ctx.strokeStyle = `rgba(110, 160, 209, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x - 3, y);
            ctx.lineTo(x + 3, y);
            ctx.moveTo(x, y - 3);
            ctx.lineTo(x, y + 3);
            ctx.stroke();
          } else {
            ctx.fillStyle = `rgba(110, 160, 209, ${alpha * 0.45})`;
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
    };

    const tick = () => {
      time += 1;
      drawFrame(time);
      animId = window.requestAnimationFrame(tick);
    };

    const handleMotionChange = (e) => {
      prefersReduced = e.matches;
      if (animId) window.cancelAnimationFrame(animId);
      if (prefersReduced) {
        drawFrame(0);
      } else {
        animId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    if (prefersReduced) {
      drawFrame(0);
    } else {
      animId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
