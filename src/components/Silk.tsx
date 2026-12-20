"use client";

import { useEffect, useRef } from "react";

// A field of fine threads shares two moving curves. Keep the centre of the
// portrait clear by confining the field to its lower and outer edges.
export default function Silk() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      visible = false;
    let w = 0,
      h = 0,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    const hero = canvas.parentElement!;
    function paint(now: number) {
      const c = ctx!;
      const t = motion.matches ? 0 : now * 0.00045;
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      c.clearRect(0, 0, w, h);
      const phone = w <= 760;
      const count = phone ? 56 : 108;
      const wave = (u: number, v: number) => {
        const bend = Math.sin(8 * u + 2.6 * v + t + x) * 0.038;
        const fold = Math.sin(13 * u - 2 * v - t * 0.7) * 0.028;
        const base = phone
          ? 0.89 - 0.29 * Math.pow(u, 6)
          : 0.94 -
            0.1 * Math.exp(-Math.pow((u - 0.55) * 9, 2)) -
            0.47 * Math.pow(u, 9);
        return (
          h *
          (base +
            bend +
            fold +
            0.16 * (v - 0.5) * Math.sin(u * 10 + t * 0.4) +
            y * 0.04)
        );
      };
      const gradient = c.createLinearGradient(0, 0, w, 0);
      gradient.addColorStop(0, "#ff7e36");
      gradient.addColorStop(0.28, phone ? "#fa8c47" : "#752f15");
      gradient.addColorStop(0.56, "#ff9d57");
      gradient.addColorStop(0.74, "#ffd19e");
      gradient.addColorStop(1, "#ff7a2b");
      c.globalCompositeOperation = "lighter";
      c.strokeStyle = gradient;
      for (let i = 0; i <= count; i++) {
        const v = i / count;
        c.beginPath();
        for (let k = 0; k <= 128; k++) {
          c.lineTo((k * w) / 128, wave(k / 128, v));
        }
        c.lineWidth = i % 20 ? 0.65 : 1.25;
        c.globalAlpha = i % 20 ? 0.16 : 0.48;
        c.stroke();
      }
      for (let j = 1; j < count * 2; j++) {
        const u = (j * 0.618034 + t * 0.017) % 1;
        const pos =
          wave(u, (j * 0.37) % 1) + h * Math.sin(j * 93 + t * 0.4) * (phone ? 0.06 : 0.12);
        c.fillStyle = "#ffbc7f";
        c.globalAlpha = 0.45 + 0.4 * Math.sin(j + t * 2);
        c.beginPath();
        c.arc(u * w, pos, j % 9 === 0 ? 1.4 : 0.65, 0, Math.PI * 2);
        c.fill();
      }
    }
    function tick(now: number) {
      if (now - last >= 32) {
        paint(now);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      const dpr = Math.min(devicePixelRatio, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motion.matches) x = y = targetX = targetY = 0;
      paint(0);
      if (visible && !motion.matches && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      targetX = e.clientX / w - 0.5;
      targetY = e.clientY / h - 0.5;
    }
    const size = new ResizeObserver(sync);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    size.observe(canvas);
    view.observe(hero);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    hero.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      hero.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas className="silk" ref={ref} aria-hidden />;
}
