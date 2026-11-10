"use client";

import { useEffect, useRef, useState } from "react";
import { defaultSignalSettings, type SignalPalette } from "@/lib/lab";
import { browserSignalEnvironment, createSignalRuntime, type SignalSnapshot } from "@/lib/signal-runtime";
import styles from "@/app/lab/lab.module.css";

const initialSnapshot: SignalSnapshot = { settings: { ...defaultSignalSettings }, playing: false, available: true, reducedMotion: false, hidden: false, phase: 0 };

export function SignalField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const runtime = useRef<ReturnType<typeof createSignalRuntime> | null>(null);
  const [snapshot, setSnapshot] = useState(initialSnapshot);

  useEffect(() => {
    if (!canvas.current) return;
    const controller = createSignalRuntime(canvas.current, browserSignalEnvironment(canvas.current), setSnapshot);
    runtime.current = controller;
    return () => { controller.dispose(); runtime.current = null; };
  }, []);

  const { settings, playing, available, reducedMotion, hidden } = snapshot;
  const status = !available ? "Drawing is unavailable in this browser. You can still explore the other experiments from Lab."
    : reducedMotion ? "Reduced motion is on. Explore a still frame with the controls below."
    : hidden ? "Paused while this page is hidden. Press Play when you return."
    : playing ? "Playing. Pause to hold this moment." : "Paused. Adjust the field, or press Play to set it in motion.";

  return <section className={styles.workbench} aria-label="Signal field controls and preview">
    <div className={styles.canvasStage}>
      <div className={styles.stageTop}><span>WAVE / 001</span><span>{playing ? "PLAYING" : "STILL FRAME"}</span></div>
      <canvas ref={canvas} className={styles.canvas} role="img" aria-label={`Particle wave with ${settings.density} columns and ${settings.palette} colors. ${playing ? "Playing" : "Paused"}.`}>
        A particle wave. Adjust density, speed, and color below.
      </canvas>
      {!available && <p className={styles.canvasFallback}>Your browser cannot draw this preview.<br />The experiment’s description and Lab navigation remain available.</p>}
      <div className={styles.stageBottom}><span>{settings.density * 16} POINTS</span><span>LIGHT × RHYTHM × CODE</span></div>
    </div>
    <div className={styles.controls}>
      <div className={styles.controlGrid}>
        <label className={styles.control} htmlFor="signal-density"><span>Wave detail <output>{settings.density} columns</output></span><input id="signal-density" type="range" min="12" max="48" step="1" value={settings.density} disabled={!available} onChange={event=>runtime.current?.update({density:Number(event.target.value)})} /></label>
        <label className={styles.control} htmlFor="signal-speed"><span>Speed <output>{settings.speed.toFixed(2)}×</output></span><input id="signal-speed" type="range" min="0.25" max="1.5" step="0.05" value={settings.speed} disabled={!available} onChange={event=>runtime.current?.update({speed:Number(event.target.value)})} /></label>
        <label className={styles.control} htmlFor="signal-palette"><span>Color palette</span><select id="signal-palette" value={settings.palette} disabled={!available} onChange={event=>runtime.current?.update({palette:event.target.value as SignalPalette})}><option value="mixed">Mixed · Violet + Cyan</option><option value="violet">Violet</option><option value="cyan">Cyan</option></select></label>
      </div>
      <div className={styles.controlFooter}>
        <p role="status" className={styles.status}>{status}</p>
        <div className={styles.actions}><button type="button" className="button-link button-link--primary" disabled={!available || reducedMotion || hidden} onClick={()=>playing?runtime.current?.pause():runtime.current?.play()}>{playing ? "Pause" : "Play"}<span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span></button><button type="button" className="button-link button-link--secondary" onClick={()=>runtime.current?.reset()}>Reset</button></div>
      </div>
    </div>
  </section>;
}
