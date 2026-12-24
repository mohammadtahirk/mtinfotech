'use client';
import { useEffect, useRef } from 'react';
import { SITE } from '@/data/portfolio';

/**
 * Interactive pin-particle wordmark with negative (magnetic repel) hover physics.
 * Particles scatter smoothly away from the cursor/touch point, tint warmly as
 * they displace, and spring back into crisp letterforms when released.
 */
export default function FooterParticlesWordmark({
  text = SITE.brand,
  className = '',
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let particles = [];
    let width = 0;
    let height = 0;
    let dotRadius = 1.6;
    let rafId = null;
    let isRunning = false;
    const pointer = { x: -9999, y: -9999, active: false };

    const buildParticles = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(240, Math.floor(rect.width));
      const gap = width < 480 ? 3.5 : width < 900 ? 4.5 : 5.5;
      dotRadius = width < 480 ? 1.15 : width < 900 ? 1.45 : 1.75;

      // Pick font size so full wordmark fits horizontally inside container with breathing room
      const displayFont = getComputedStyle(document.documentElement)
        .getPropertyValue('--font-display')
        .trim();
      const family = displayFont || '"Bricolage Grotesque", system-ui, sans-serif';

      const off = document.createElement('canvas');
      const octx = off.getContext('2d');
      const probeSize = 100;
      octx.font = `700 ${probeSize}px ${family}`;
      const probeW = Math.max(octx.measureText(text).width, 1);
      const targetW = width * 0.96;
      const fontSize = Math.min(Math.max(Math.floor((targetW / probeW) * probeSize), 26), 156);
      height = Math.max(76, Math.ceil(fontSize * 1.42));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      off.width = width;
      off.height = height;
      octx.clearRect(0, 0, width, height);
      octx.font = `700 ${fontSize}px ${family}`;
      octx.fillStyle = '#ffffff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText(text, width / 2, height * 0.5);

      const data = octx.getImageData(0, 0, width, height).data;
      particles = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const idx = (Math.floor(y) * width + Math.floor(x)) * 4 + 3;
          if (data[idx] > 110) {
            particles.push({
              x,
              y,
              ox: x,
              oy: y,
              vx: 0,
              vy: 0,
              heat: 0,
            });
          }
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(245, 242, 235, 0.24)';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      const repelRadius = Math.max(78, Math.min(145, width * 0.12));
      const repelRadiusSq = repelRadius * repelRadius;
      const spring = 0.085;
      const damping = 0.78;
      let stillMoving = false;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < repelRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (repelRadius - dist) / repelRadius;
            // Negative magnetic push straight away from pointer
            const push = force * force * 11.5;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
            p.heat = Math.min(1, p.heat + force * 0.55);
          }
        }

        // Spring back to home glyph coordinate
        p.vx += (p.ox - p.x) * spring;
        p.vy += (p.oy - p.y) * spring;
        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx;
        p.y += p.vy;
        p.heat *= 0.92;

        const disp = Math.abs(p.x - p.ox) + Math.abs(p.y - p.oy);
        if (disp > 0.08 || Math.abs(p.vx) > 0.05 || Math.abs(p.vy) > 0.05 || p.heat > 0.02) {
          stillMoving = true;
        }

        // Blend resting subtle pin gray -> bright ivory -> warm terracotta (#ff8452) on push
        const h = p.heat;
        if (h > 0.04) {
          const r = Math.round(115 + h * (255 - 115));
          const g = Math.round(112 + h * (132 - 112));
          const b = Math.round(106 + h * (82 - 106));
          const a = 0.34 + h * 0.66;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, dotRadius * (1 + h * 0.45), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(245, 242, 235, 0.24)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (pointer.active || stillMoving) {
        rafId = requestAnimationFrame(step);
      } else {
        isRunning = false;
      }
    };

    const kick = () => {
      if (prefersReduced) return;
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(step);
      }
    };

    const init = () => {
      buildParticles();
      drawStatic();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
      kick();
    };

    const onMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const onMouseLeave = () => {
      pointer.active = false;
      kick();
    };
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => {
      pointer.active = false;
      kick();
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('touchstart', onTouchMove, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd);

    const ro = new ResizeObserver(() => {
      buildParticles();
      if (!isRunning) drawStatic();
    });
    ro.observe(wrap);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('touchstart', onTouchMove);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, [text]);

  return (
    <div
      ref={wrapRef}
      className={`w-full select-none cursor-crosshair ${className}`}
      role="img"
      aria-label={text}
    >
      <canvas ref={canvasRef} className="block w-full touch-pan-y" />
    </div>
  );
}
