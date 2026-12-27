"use client";

import { useEffect, useRef } from "react";

type Ripple = { x: number; y: number; start: number };

/**
 * Continuously moving beige wavy lines.
 *
 * The cursor effect is a smooth ripple, matching the original preview:
 * lines curve smoothly away around the pointer and moving the pointer
 * sends soft expanding ripples through the stack. Displacement is a
 * continuous function of distance (no sign flips), so lines never
 * kink into straight segments or square notches.
 */
export default function WaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = reduced ? 0.4 : 1;
    const amplitudeScale = reduced ? 0.6 : 1;

    // Smoothed pointer position (lerped every frame) so the bend
    // glides instead of snapping to the raw cursor position.
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const ripples: Ripple[] = [];
    let lastRipple = 0;
    let lastRippleX = -9999;
    let lastRippleY = -9999;

    let width = 0;
    let height = 0;
    let raf = 0;
    let t = Math.random() * 1000;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const addRipple = (x: number, y: number) => {
      const now = performance.now();
      const moved = Math.hypot(x - lastRippleX, y - lastRippleY);
      if (now - lastRipple < 90 || moved < 28) return;
      lastRipple = now;
      lastRippleX = x;
      lastRippleY = y;
      ripples.push({ x, y, start: now });
      if (ripples.length > 14) ripples.shift();
    };

    const onMouse = (e: MouseEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      if (mouse.x < -1000) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
      addRipple(e.clientX, e.clientY);
    };
    const onTouch = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      mouse.tx = touch.clientX;
      mouse.ty = touch.clientY;
      if (mouse.x < -1000) {
        mouse.x = touch.clientX;
        mouse.y = touch.clientY;
      }
      addRipple(touch.clientX, touch.clientY);
    };

    const draw = () => {
      t += 0.011 * speed;
      const now = performance.now();

      // Glide the effective pointer toward the real one.
      if (mouse.tx > -1000) {
        mouse.x += (mouse.tx - mouse.x) * 0.08;
        mouse.y += (mouse.ty - mouse.y) * 0.08;
      }

      // Drop finished ripples.
      while (ripples.length && now - ripples[0].start > 1500) ripples.shift();

      ctx.clearRect(0, 0, width, height);

      const spacing = 48;
      const lines = Math.max(12, Math.min(26, Math.ceil(height / spacing) + 2));

      for (let i = 0; i < lines; i++) {
        const baseY = -spacing + i * spacing + (height % spacing) / 2;
        // One solid beige for every line — no gradient.
        ctx.strokeStyle = "rgba(222,205,175,0.48)";
        ctx.lineWidth = 1.35;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.beginPath();

        // Fine sampling (6px) + smooth midpoint curves keep every
        // bend a continuous ripple rather than straight segments.
        let prevX = -24;
        let prevY = 0;
        for (let x = -24; x <= width + 24; x += 6) {
          const wave =
            (Math.sin(x * 0.0038 + t * 1.5 + i * 0.62) * 16 +
              Math.sin(x * 0.0015 - t * 0.9 + i * 0.34) * 24 +
              Math.sin(x * 0.0085 + t * 2.1 - i * 0.22) * 4) *
            amplitudeScale;

          let y = baseY + wave;

          // Smooth cursor ripple: tanh gives a continuous push away
          // from the pointer (zero at the pointer, saturating with
          // distance) inside a gaussian falloff, so lines peak and
          // trough smoothly around it — never a kink or square notch.
          if (mouse.x > -1000) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const falloff = Math.exp(
              -(dx * dx) / (2 * 175 * 175) - (dy * dy) / (2 * 175 * 175)
            );
            y += Math.tanh(dy / 42) * 62 * falloff * amplitudeScale;
          }

          // Expanding ripples left behind by pointer movement.
          for (const ripple of ripples) {
            const age = now - ripple.start;
            const dx = x - ripple.x;
            const dy = y - ripple.y;
            const dist = Math.hypot(dx, dy) || 1;
            const wavefront = Math.sin(dist * 0.045 - age * 0.011);
            const envelope =
              Math.exp(-age / 850) * Math.exp(-dist / 460);
            y += wavefront * envelope * 11 * (dy / dist) * amplitudeScale;
          }

          if (x === -24) {
            ctx.moveTo(x, y);
          } else {
            const midX = (prevX + x) / 2;
            const midY = (prevY + y) / 2;
            ctx.quadraticCurveTo(prevX, prevY, midX, midY);
          }
          prevX = x;
          prevY = y;
        }
        ctx.lineTo(width + 24, prevY);
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
