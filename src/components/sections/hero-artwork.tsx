"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createHeroMotion, drawHeroScene } from "@/lib/hero-scene";
import styles from "./hero-artwork.module.css";

export function HeroArtwork({ className }: { className: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof createHeroMotion> | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let context: CanvasRenderingContext2D | null;
    try { context = element.getContext("2d"); } catch { context = null; }
    if (!context) return;
    const drawingContext = context;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 };
    let width = 1, height = 1;
    function size() {
      const bounds = element!.getBoundingClientRect();
      width = Math.max(1, bounds.width); height = Math.max(1, bounds.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      element!.width = Math.max(1, Math.round(width * ratio)); element!.height = Math.max(1, Math.round(height * ratio));
      drawingContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    size();
    const motion = createHeroMotion(time => {
      pointer.x += (target.x - pointer.x) * 0.07; pointer.y += (target.y - pointer.y) * 0.07;
      drawHeroScene(drawingContext, width, height, time, pointer);
      if (portrait.current) {
        const float = media.matches ? 0 : Math.sin(time * 0.6) * 5;
        portrait.current.style.transform = `perspective(900px) translate3d(${pointer.x * 7}px, ${pointer.y * 4 + float}px, 0) rotateX(${-pointer.y * 2}deg) rotateY(${pointer.x * 3}deg)`;
      }
    }, { request: callback => requestAnimationFrame(callback), cancel: id => cancelAnimationFrame(id) }, { paused: false, reduced: media.matches, visible: !document.hidden, inView: false });
    controller.current = motion;
    setAvailable(true); setReduced(media.matches);
    const resize = new ResizeObserver(() => { size(); motion.redraw(); }); resize.observe(element);
    const intersection = new IntersectionObserver(entries => motion.update({ inView: entries[0].isIntersecting }), { threshold: 0 }); intersection.observe(element);
    const visibility = () => motion.update({ visible: !document.hidden });
    const preference = () => { setReduced(media.matches); target.x = 0; target.y = 0; pointer.x = 0; pointer.y = 0; motion.update({ reduced: media.matches }); motion.redraw(); };
    const surface = element.parentElement?.parentElement;
    const move = (event: PointerEvent) => {
      if (media.matches || event.pointerType !== "mouse") return;
      const bounds = element.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      target.y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    };
    const leave = () => { target.x = 0; target.y = 0; };
    document.addEventListener("visibilitychange", visibility); media.addEventListener("change", preference);
    surface?.addEventListener("pointermove", move); surface?.addEventListener("pointerleave", leave);
    return () => {
      motion.dispose(); controller.current = null; resize.disconnect(); intersection.disconnect();
      document.removeEventListener("visibilitychange", visibility); media.removeEventListener("change", preference);
      surface?.removeEventListener("pointermove", move); surface?.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className={`${className} ${styles.scene}`} data-motion={reduced ? "reduced" : paused ? "paused" : "playing"}>
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      <div className={styles.portraitFrame}>
        <div ref={portrait} className={styles.portrait}>
          <Image src="/brand/zhaox-ai-avatar.jpg" alt="ZhaoX’s digital avatar with cyan and violet light" fill sizes="(max-width: 895px) 90vw, 48vw" loading="eager" className={styles.avatar} />
        </div>
      </div>
      <div className={styles.caption} aria-hidden="true"><span className="signal-dot" />ZHAOX. / DIGITAL SELF<span>HUMAN × TECHNOLOGY</span></div>
      {available && <button type="button" className={styles.motionToggle} disabled={reduced} aria-label={reduced ? "Visual motion disabled by reduced-motion preference" : paused ? "Resume visual motion" : "Pause visual motion"} onClick={() => { const next = !paused; setPaused(next); controller.current?.update({ paused: next }); }}><span aria-hidden="true">{reduced || paused ? "▷" : "Ⅱ"}</span>{reduced ? "Still mode" : paused ? "Motion off" : "Motion on"}</button>}
    </div>
  );
}
