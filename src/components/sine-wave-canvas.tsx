"use client";

import { useEffect, useRef } from "react";

/**
 * Layered sine-wave canvas: five flowing waves in cyan / sky / electric
 * blue that drift across the hero. Pauses when off-screen
 * (IntersectionObserver) and renders one static frame when the user
 * prefers reduced motion.
 */
export function SineWaveCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let raf = 0;
    let t = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !reduced) raf = requestAnimationFrame(draw);
        else cancelAnimationFrame(raf);
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    const layers = [
      { color: "rgba(34, 211, 238, 0.55)", amp: 26, freq: 0.0032, speed: 0.011, y: 0.62 },
      { color: "rgba(56, 189, 248, 0.4)", amp: 34, freq: 0.0024, speed: 0.008, y: 0.7 },
      { color: "rgba(37, 99, 235, 0.45)", amp: 22, freq: 0.0042, speed: 0.014, y: 0.78 },
      { color: "rgba(34, 211, 238, 0.28)", amp: 40, freq: 0.0018, speed: 0.006, y: 0.86 },
      { color: "rgba(96, 165, 250, 0.3)", amp: 18, freq: 0.005, speed: 0.017, y: 0.94 },
    ];

    function draw() {
      const { width, height } = canvas!.getBoundingClientRect();
      ctx!.clearRect(0, 0, width, height);
      for (const layer of layers) {
        ctx!.beginPath();
        ctx!.moveTo(0, height * layer.y);
        for (let x = 0; x <= width; x += 4) {
          const y =
            height * layer.y +
            Math.sin(x * layer.freq + t * layer.speed * 60) * layer.amp +
            Math.sin(x * layer.freq * 0.5 - t * layer.speed * 30) * layer.amp * 0.4;
          ctx!.lineTo(x, y);
        }
        ctx!.strokeStyle = layer.color;
        ctx!.lineWidth = 1.5;
        ctx!.stroke();
      }
      t += 1;
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
