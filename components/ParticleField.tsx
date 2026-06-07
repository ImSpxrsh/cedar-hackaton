"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: [number, number, number];
  phase: number;
}

/**
 * A very slow drift of faint motes behind the headline. No lines, no grid —
 * nothing that reads "data viz." Just quiet movement, capped low enough that
 * the text always wins. Honors prefers-reduced-motion by holding still.
 */
export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const TEAL: [number, number, number] = [78, 205, 196];
    const LAVENDER: [number, number, number] = [167, 139, 250];

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let raf = 0;
    let t = 0;

    const seed = () => {
      const count = Math.min(46, Math.floor((width * height) / 26000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.09,
        vy: (Math.random() - 0.5) * 0.09,
        r: 0.6 + Math.random() * 1.8,
        hue: Math.random() > 0.5 ? TEAL : LAVENDER,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth ?? window.innerWidth;
      height = parent?.clientHeight ?? window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const drawGlow = () => {
      // Soft central radial pulse — the "light source" behind the words.
      const cx = width / 2;
      const cy = height * 0.42;
      const breathe = reduceMotion ? 0.5 : 0.5 + Math.sin(t * 0.0006) * 0.5;
      const radius = Math.max(width, height) * (0.34 + breathe * 0.05);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      g.addColorStop(0, `rgba(78, 205, 196, ${0.07 + breathe * 0.03})`);
      g.addColorStop(0.5, "rgba(167, 139, 250, 0.025)");
      g.addColorStop(1, "rgba(13, 13, 15, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      drawGlow();

      for (const p of particles) {
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += 0.012;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
        const twinkle = reduceMotion ? 0.6 : 0.45 + Math.sin(p.phase) * 0.4;
        const [r, g, b] = p.hue;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.14 * twinkle})`;
        ctx.fill();
      }

      if (!reduceMotion) {
        t += 16;
        raf = requestAnimationFrame(render);
      }
    };

    resize();
    render();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.85]"
    />
  );
}
