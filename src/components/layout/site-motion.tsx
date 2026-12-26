"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ParticleField } from "./particle-field";

const reducedQuery = "(prefers-reduced-motion: reduce)";
function subscribePreference(update: () => void) {
  const media = window.matchMedia(reducedQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

const MotionContext = createContext({ paused: false, reduced: false, toggle: () => {} });
export const useSiteMotion = () => useContext(MotionContext);

export function SiteMotion({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribePreference, () => matchMedia(reducedQuery).matches, () => false);
  const still = paused || reduced;
  const pathname = usePathname();

  useEffect(() => {
    if (still || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.setAttribute("data-revealed", "");
      }
    });
    // Only animate content below the fold. Initial and restored views stay readable.
    const sections = document.querySelectorAll("main [data-reveal], main section + section");
    for (const section of sections) {
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
    }
    return () => {
      observer.disconnect();
      for (const section of sections) section.removeAttribute("data-revealed");
    };
  }, [pathname, still]);

  useEffect(() => {
    if (still) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let active: HTMLElement | null = null;
    function reset() {
      active?.style.removeProperty("--pull-x");
      active?.style.removeProperty("--pull-y");
      active = null;
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !finePointer.matches) return reset();
      const button = event.target instanceof Element
        ? event.target.closest<HTMLElement>(".button-link:not(:disabled), .nav-link--emphasized") : null;
      if (button !== active) reset();
      if (!button || event.buttons) return;
      active = button;
      const box = button.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      button.style.setProperty("--pull-x", `${x * 12}px`);
      button.style.setProperty("--pull-y", `${y * 7}px`);
    }
    const cleanup = new AbortController();
    const options = { signal: cleanup.signal, passive: true };
    document.addEventListener("pointermove", move, options);
    document.documentElement.addEventListener("pointerleave", reset, options);
    document.addEventListener("pointercancel", reset, options);
    document.addEventListener("keydown", reset, options);
    window.addEventListener("blur", reset, options);
    window.addEventListener("scroll", reset, options);
    return () => { cleanup.abort(); reset(); };
  }, [pathname, still]);

  return (
    <MotionContext.Provider value={{ paused, reduced, toggle: () => setPaused(value => !value) }}>
      <div className="site-shell" data-still={still}>
        <ParticleField still={still} />
        {children}
      </div>
    </MotionContext.Provider>
  );
}

export function MotionToggle() {
  const { paused, reduced, toggle } = useSiteMotion();
  const label = reduced ? "Visual motion disabled by reduced-motion preference"
    : paused ? "Resume visual motion" : "Pause visual motion";
  return (
    <button className="motion-toggle" type="button" onClick={toggle} disabled={reduced} aria-label={label} title={label}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        {paused || reduced ? <path d="M8 5 19 12 8 19Z" strokeLinejoin="round" /> : <path d="M8.5 5.5v13m7-13v13" strokeWidth="3" />}
      </svg>
    </button>
  );
}
