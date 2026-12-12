"use client";

import { useEffect, useRef } from "react";
import { usePref } from "./Prefs";

interface Star { x: number; y: number; r: number; tw: number; sp: number; depth: number }
interface Shooting { x: number; y: number; vx: number; vy: number; life: number }

/** Decorative night sky. Twinkles, drifts with the pointer, and sends a shooting star where you click.
 *  Freezes to a still sky when animations are paused or the reader prefers reduced motion. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [motion] = usePref("motion");

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const animate = motion === "on";
    let stars: Star[] = [];
    const shooting: Shooting[] = [];
    let w = 0, h = 0, raf = 0, t = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 4200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.25,
        tw: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.02 + 0.005,
        depth: Math.random() * 0.8 + 0.2,
      }));
      if (!animate) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      for (const s of stars) {
        const a = animate ? 0.55 + Math.sin(s.tw + t * s.sp * 6) * 0.45 : 0.8;
        const px = s.x + pointer.x * s.depth * 18;
        const py = s.y + pointer.y * s.depth * 12 + (animate ? (t * 0.04 * s.depth) % h : 0);
        ctx.beginPath();
        ctx.arc(((px % w) + w) % w, ((py % h) + h) % h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 240, 255, ${a})`;
        ctx.fill();
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const s = shooting[i];
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 10, s.y - s.vy * 10);
        grad.addColorStop(0, `rgba(255, 240, 210, ${s.life})`);
        grad.addColorStop(1, "rgba(255, 240, 210, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 10, s.y - s.vy * 10);
        ctx.stroke();
        s.x += s.vx; s.y += s.vy; s.life -= 0.015;
        if (s.life <= 0) shooting.splice(i, 1);
      }
    };

    const loop = () => {
      t += 1;
      draw();
      raf = requestAnimationFrame(loop);
    };

    const host = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left) / r.width - 0.5;
      pointer.ty = (e.clientY - r.top) / r.height - 0.5;
    };
    const onClick = (e: MouseEvent) => {
      if (!animate) return;
      if ((e.target as HTMLElement).closest("a, button")) return;
      const r = host.getBoundingClientRect();
      shooting.push({ x: e.clientX - r.left, y: e.clientY - r.top, vx: 7 + Math.random() * 3, vy: 3 + Math.random() * 2, life: 1 });
    };

    resize();
    window.addEventListener("resize", resize);
    if (animate) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("click", onClick);
      raf = requestAnimationFrame(loop);
    }
    // Stop the animation when the hero scrolls out of view.
    const io = new IntersectionObserver(([entry]) => {
      if (!animate) return;
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(loop);
    });
    io.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("click", onClick);
    };
  }, [motion]);

  return <canvas ref={ref} aria-hidden="true" />;
}
