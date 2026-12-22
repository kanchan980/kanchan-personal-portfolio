import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/** Faint drifting dots behind the page, with a little scroll parallax. */
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const count = window.matchMedia("(pointer: coarse)").matches ? 26 : 64;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 1.3 + 0.4,
      vx: (Math.random() - 0.5) * 0.000015,
      vy: -(Math.random() * 0.000018 + 0.000004),
      depth: Math.random() * 0.25 + 0.05,
      color: `rgba(${Math.random() > 0.5 ? "101,92,255" : "0,212,255"},${(Math.random() * 0.5 + 0.25).toFixed(2)})`,
    }));

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = performance.now();

    const draw = (delta: number) => {
      context.clearRect(0, 0, width, height);
      const scroll = window.scrollY;
      for (const particle of particles) {
        particle.x = (particle.x + particle.vx * delta + 1) % 1;
        particle.y = (particle.y + particle.vy * delta + 1) % 1;
        const y = (((particle.y * height - scroll * particle.depth) % height) + height) % height;
        context.beginPath();
        context.arc(particle.x * width, y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.color;
        context.fill();
      }
    };

    const loop = (now: number) => {
      draw(Math.min(now - last, 48));
      last = now;
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(0);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (document.hidden || reduced) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    resize();
    onVisibility();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-60" />;
}
