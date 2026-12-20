'use client';
import { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

/**
 * Interactive HTML5 canvas halftone dot-matrix wordmark.
 * Draws crisp dots sampled from the loaded display font; dots swell organically
 * near the pointer (and drift gently when idle), respecting reduced motion.
 */
export default function HalftoneWordmark({
  text = 'mohammad tahir',
  className = '',
}) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const pointerRef = useRef({ x: 0.35, y: 0.5, active: false });
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = null;
    let dots = [];
    let width = 0;
    let height = 0;
    let spacing = 6;
    let startTime = performance.now();

    const getInk = () => (theme === 'dark' ? '#f5f2eb' : '#111110');

    const buildDots = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(240, Math.floor(rect.width));
      const isCompact = width < 520;
      const lines = isCompact ? text.split(' ') : [text];
      spacing = width < 420 ? 5 : width < 760 ? 5.5 : 6.5;

      // Determine font size so the wordmark fills cleanly with breathing room
      const maxLineChars = Math.max(...lines.map((l) => l.length));
      const targetFont = Math.min(
        width < 520 ? width * 0.2 : width / (maxLineChars * 0.56),
        148
      );
      const fontSize = Math.max(36, Math.round(targetFont));
      const lineHeight = fontSize * 0.96;
      height = Math.ceil(lines.length * lineHeight + fontSize * 0.34);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen raster canvas to sample glyphs into halftone dots
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#000';
      octx.textAlign = 'left';
      octx.textBaseline = 'middle';

      const displayFont = getComputedStyle(document.documentElement)
        .getPropertyValue('--font-display')
        .trim();
      const family = displayFont || '"Bricolage Grotesque", system-ui, sans-serif';
      octx.font = `600 ${fontSize}px ${family}`;

      const totalBlockH = lines.length * lineHeight;
      const topY = (height - totalBlockH) / 2 + lineHeight / 2;

      lines.forEach((line, i) => {
        // Fit line cleanly if wider than container
        const measured = octx.measureText(line).width;
        const maxW = width - 8;
        if (measured > maxW) {
          octx.save();
          const scale = maxW / measured;
          octx.translate(0, topY + i * lineHeight);
          octx.scale(scale, 1);
          octx.fillText(line, 0, 0);
          octx.restore();
        } else {
          octx.fillText(line, 0, topY + i * lineHeight);
        }
      });

      const img = octx.getImageData(0, 0, width, height).data;
      dots = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const px = Math.floor(x);
          const py = Math.floor(y);
          const alpha = img[(py * width + px) * 4 + 3];
          if (alpha > 95) {
            dots.push({ x, y, a: alpha / 255 });
          }
        }
      }
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      const t = (now - startTime) * 0.00045;
      const focalX = pointerRef.current.active
        ? pointerRef.current.x * width
        : (0.28 + 0.16 * Math.sin(t * 1.15) + 0.08 * Math.cos(t * 0.7)) * width;
      const focalY = pointerRef.current.active
        ? pointerRef.current.y * height
        : height * 0.52;

      const radius = Math.max(115, width * 0.19);
      const ink = getInk();
      ctx.fillStyle = ink;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - focalX;
        const dy = d.y - focalY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / radius);
        const wave = influence * influence;

        const r = spacing * (0.145 + wave * 0.34) * d.a;
        const alpha = 0.24 + wave * 0.76;

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const init = () => {
      buildDots();
      draw(performance.now());
    };

    // Wait briefly for webfont readiness so glyph shapes match Bricolage Grotesque
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    const ro = new ResizeObserver(() => {
      buildDots();
      if (prefersReduced) draw(performance.now());
    });
    ro.observe(wrap);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [text, theme]);

  const handleMove = (e) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  const handleLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`w-full select-none cursor-crosshair ${className}`}
      aria-label={text}
      role="img"
    >
      <canvas ref={canvasRef} className="block w-full" />
    </div>
  );
}
