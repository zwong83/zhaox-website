"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import styles from "./hover-surface.module.css";
import { useSiteMotion } from "@/components/layout/site-motion";

type HoverSurfaceProps = Pick<ComponentPropsWithoutRef<"div">, "children" | "className" | "role" | "aria-labelledby">;

/** Decorative pointer feedback; children retain their own links and focus order. */
export function HoverSurface({ children, className = "", ...props }: HoverSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { paused } = useSiteMotion();

  useEffect(() => {
    const surface = ref.current;
    if (!surface || paused) return;
    const preference = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let clientX = 0;
    let clientY = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      delete surface.dataset.pointerActive;
      for (const property of ["--light-x", "--light-y", "--tilt-x", "--tilt-y"]) {
        surface.style.removeProperty(property);
      }
    };
    const draw = () => {
      frame = 0;
      const bounds = surface.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
      const y = Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height));
      surface.style.setProperty("--light-x", `${x * 100}%`);
      surface.style.setProperty("--light-y", `${y * 100}%`);
      surface.style.setProperty("--tilt-x", `${(0.5 - y) * 4}deg`);
      surface.style.setProperty("--tilt-y", `${(x - 0.5) * 4}deg`);
      surface.dataset.pointerActive = "true";
    };
    const move = (event: PointerEvent) => {
      if (!preference.matches || event.pointerType === "touch" || document.hidden) return;
      clientX = event.clientX;
      clientY = event.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const visibility = () => { if (document.hidden) reset(); };

    surface.addEventListener("pointermove", move, { passive: true });
    surface.addEventListener("pointerleave", reset);
    surface.addEventListener("pointercancel", reset);
    preference.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true, capture: true });
    document.addEventListener("visibilitychange", visibility);
    return () => {
      reset();
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("pointerleave", reset);
      surface.removeEventListener("pointercancel", reset);
      preference.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset, true);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [paused]);

  return <div ref={ref} className={`${className} ${styles.surface}`} {...props}>
    <span className={styles.edge} aria-hidden="true" />
    {children}
  </div>;
}
