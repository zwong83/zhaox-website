"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./scroll-light-trail.module.css";
import { useSiteMotion } from "@/components/layout/site-motion";

export function ScrollLightTrail({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const { paused } = useSiteMotion();

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cards = Array.from(element.querySelectorAll<HTMLElement>("li"));
    let frame: number | null = null;
    let disposed = false;

    function renderProgress() {
      frame = null;
      if (disposed) return;

      const bounds = element!.getBoundingClientRect();
      const start = window.scrollY + bounds.top - window.innerHeight * 0.85;
      const pageEnd = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const end = Math.min(window.scrollY + bounds.bottom - window.innerHeight * 0.35, pageEnd);
      const progress = paused || preference.matches ? 1 : Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, end - start)));

      element!.style.setProperty("--scroll-progress", String(progress));
      element!.dataset.reducedMotion = String(preference.matches);
      cards.forEach((card, index) => {
        const localProgress = Math.max(0, Math.min(1, progress * cards.length - index));
        card.style.setProperty("--card-progress", String(localProgress));
        card.dataset.illuminated = String(localProgress > 0.05);
      });
    }

    // Scroll events share one pending frame. There is no idle animation loop.
    function schedule() {
      if (disposed || frame !== null) return;
      frame = window.requestAnimationFrame(renderProgress);
    }

    renderProgress();
    const resize = new ResizeObserver(schedule);
    resize.observe(document.documentElement);
    resize.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", schedule);
    return () => {
      disposed = true;
      if (frame !== null) window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", schedule);
    };
  }, [paused]);

  return (
    <div ref={root} className={styles.journey} data-scroll-light="">
      <div className={styles.track} aria-hidden="true">
        <span className={styles.fill} />
        <span className={styles.comet} />
        <span className={styles.head} />
      </div>
      {children}
    </div>
  );
}
