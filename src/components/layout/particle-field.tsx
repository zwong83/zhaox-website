"use client";

import { useEffect, useRef } from "react";
import { createHeroMotion } from "@/lib/hero-scene";

export function ParticleField({ still }: { still: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const controller = useRef<ReturnType<typeof createHeroMotion> | null>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    let width = 0, height = 0;
    const size = () => {
      width = element.clientWidth;
      height = element.clientHeight;
      const ratio = Math.min(devicePixelRatio, 1.5);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    size();
    const pointer = { x: -500, y: -500 };
    const leave = () => { pointer.x = pointer.y = -500; };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const draw = (time: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      const count = Math.min(150, Math.ceil(width * height / 9400));
      for (let i = 0; i < count; i++) {
        const x = width * ((i * 0.618034) % 1) + 12 * Math.sin(time * 0.18 + i);
        const y = height * ((i * 0.414214) % 1) + 16 * Math.cos(time * 0.13 + i * 3);
        const dx = x - pointer.x, dy = y - pointer.y;
        const strength = Math.max(0, 1 - Math.hypot(dx, dy) / 185);
        const px = x + dx * strength * 0.42, py = y + dy * strength * 0.42;
        context.fillStyle = i % 3 ? "#b5abff" : "#65dbff";
        context.globalAlpha = 0.27 + Math.sin(time * 0.65 + i) * 0.13 + strength * 0.5;
        context.beginPath();
        context.arc(px, py, (i % 6 ? 0.85 : 1.6) + strength, 0, Math.PI * 2);
        context.fill();
        if (strength > 0.18) {
          context.globalAlpha = (strength - 0.18) * 0.4;
          context.strokeStyle = "#90cdff";
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.lineTo(px, py);
          context.stroke();
        }
      }

      // A sparse wave along the margins keeps the reading column clear.
      const columns = Math.min(110, Math.ceil(width / 14));
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col <= columns; col++) {
          const u = col / columns;
          const edge = Math.abs(u * 2 - 1);
          const x = width * u;
          const y = height * (0.72 + 0.12 * Math.sin(u * 5 + time * 0.17 + row * 0.105))
            + (row - 4) * 10 + 20 * Math.sin(u * 9 - time * 0.25);
          const light = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 160);
          context.globalAlpha = (0.035 + 0.32 * edge ** 3) * (1 - row / 12) + light * 0.28;
          context.fillStyle = u > 0.5 ? "#65deff" : "#b691ff";
          context.fillRect(x, y - light * 20, 1.7, 1.7);
        }
      }
      context.globalAlpha = 1;
    };
    const motion = createHeroMotion(draw, {
      request: callback => requestAnimationFrame(callback),
      cancel: id => cancelAnimationFrame(id),
    }, { paused: true, reduced: false, visible: !document.hidden, inView: true });
    controller.current = motion;
    const resize = new ResizeObserver(() => { size(); motion.redraw(); });
    resize.observe(element);
    const visibility = () => { leave(); motion.update({ visible: !document.hidden }); };
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      motion.dispose();
      controller.current = null;
      resize.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, []);
  useEffect(() => {
    controller.current?.update({ paused: still || matchMedia("(prefers-reduced-motion: reduce)").matches });
  }, [still]);
  return <canvas className="particle-field" ref={canvas} aria-hidden="true" />;
}
