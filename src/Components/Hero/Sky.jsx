import React, { useEffect, useRef } from 'react';
import { useTheme } from '../Theme/ThemeContext';

// Canvas behind the hero: twinkling stars and the odd shooting star at night,
// slow rising motes of light by day. Pauses when the hero is off screen.
export default function Sky() {
  const ref = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dark = theme === 'dark';
    let w = 0, h = 0, raf = 0, visible = true, last = 0, shooter = null, nextShot = 2500;
    let dots = [];

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / (dark ? 5200 : 14000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: dark ? Math.random() * 1.3 + 0.2 : Math.random() * 2.6 + 0.8,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.9 + 0.3,
        warm: Math.random() < (dark ? 0.12 : 0.55),
      }));
    };

    const draw = (t) => {
      const dt = Math.min(t - last, 50); last = t;
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        if (dark) {
          const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(d.p + t * 0.0016 * d.s));
          ctx.fillStyle = d.warm ? `rgba(255,200,140,${a})` : `rgba(235,242,255,${a})`;
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill();
        } else {
          d.y -= d.s * dt * 0.012;
          d.x += Math.sin(d.p + t * 0.0005) * 0.15;
          if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
          const a = 0.18 + 0.22 * (0.5 + 0.5 * Math.sin(d.p + t * 0.001));
          ctx.fillStyle = d.warm ? `rgba(240,134,34,${a})` : `rgba(4,60,127,${a * 0.6})`;
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill();
        }
      }
      if (dark && !reduced) {
        nextShot -= dt;
        if (!shooter && nextShot <= 0) {
          shooter = { x: Math.random() * w * 0.7 + w * 0.15, y: Math.random() * h * 0.3, life: 0 };
          nextShot = 5000 + Math.random() * 6000;
        }
        if (shooter) {
          shooter.life += dt;
          const k = shooter.life / 900;
          const x = shooter.x + k * 260, y = shooter.y + k * 120;
          const g = ctx.createLinearGradient(x - 90, y - 42, x, y);
          g.addColorStop(0, 'rgba(255,255,255,0)');
          g.addColorStop(1, `rgba(255,236,210,${1 - k})`);
          ctx.strokeStyle = g; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(x - 90, y - 42); ctx.lineTo(x, y); ctx.stroke();
          if (k >= 1) shooter = null;
        }
      }
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };

    seed();
    draw(0);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const onResize = () => { seed(); if (reduced) draw(0); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', onResize); };
  }, [theme]);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
