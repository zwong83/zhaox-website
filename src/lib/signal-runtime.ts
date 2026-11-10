import { createSignalPoints, defaultSignalSettings, normalizeSignalSettings, signalPixelRatio, type SignalSettings } from "./lab";

export type SignalEnvironment = {
  requestFrame: (callback: (time: number) => void) => number;
  cancelFrame: (id: number) => void;
  pixelRatio: () => number;
  reducedMotion: () => boolean;
  hidden: () => boolean;
  subscribeMotion: (callback: () => void) => () => void;
  subscribeVisibility: (callback: () => void) => () => void;
  observeResize: (callback: () => void) => () => void;
};

export type SignalSnapshot = {
  settings: SignalSettings;
  playing: boolean;
  available: boolean;
  reducedMotion: boolean;
  hidden: boolean;
  phase: number;
};

export function createSignalRuntime(
  canvas: HTMLCanvasElement,
  environment: SignalEnvironment,
  onChange: (snapshot: SignalSnapshot) => void,
) {
  let context: CanvasRenderingContext2D | null;
  try { context = canvas.getContext("2d"); } catch { context = null; }
  let settings = { ...defaultSignalSettings };
  let phase = 0;
  let playing = false;
  let disposed = false;
  let reducedMotion = environment.reducedMotion();
  let hidden = environment.hidden();
  let pendingFrame: number | null = null;
  let previousTime: number | null = null;
  let generation = 0;

  const getSnapshot = (): SignalSnapshot => ({ settings: { ...settings }, phase, playing, available: context !== null, reducedMotion, hidden });
  const notify = () => { if (!disposed) onChange(getSnapshot()); };

  function draw() {
    if (disposed || !context) return;
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(1, bounds.width);
    const height = Math.max(1, bounds.height);
    const ratio = signalPixelRatio(environment.pixelRatio());
    const physicalWidth = Math.max(1, Math.round(width * ratio));
    const physicalHeight = Math.max(1, Math.round(height * ratio));
    if (canvas.width !== physicalWidth) canvas.width = physicalWidth;
    if (canvas.height !== physicalHeight) canvas.height = physicalHeight;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    const points = createSignalPoints(settings.density, phase);
    const gradient = context.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, settings.palette === "cyan" ? "#22d3ee" : "#a78bfa");
    gradient.addColorStop(1, settings.palette === "violet" ? "#a78bfa" : "#22d3ee");
    context.strokeStyle = gradient;
    context.lineWidth = 0.65;
    for (let row = 0; row < 16; row++) {
      context.globalAlpha = 0.12 + row / 120;
      context.beginPath();
      for (let column = 0; column < settings.density; column++) {
        const point = points[row * settings.density + column];
        if (column === 0) context.moveTo(point.x * width, point.y * height);
        else context.lineTo(point.x * width, point.y * height);
      }
      context.stroke();
    }
    for (const point of points) {
      const hue = settings.palette === "violet" ? 265 : settings.palette === "cyan" ? 190 : 275 - point.x * 85;
      context.globalAlpha = 0.35 + point.depth * 0.65;
      context.fillStyle = `hsl(${hue} 95% 76%)`;
      context.beginPath();
      context.arc(point.x * width, point.y * height, 1 + point.depth * 1.25, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  }

  function schedule() {
    const activeGeneration = generation;
    pendingFrame = environment.requestFrame((time) => {
      // A callback already queued before Pause must not revive an older loop.
      if (disposed || !playing || activeGeneration !== generation) return;
      pendingFrame = null;
      if (previousTime !== null) phase += Math.min(0.05, Math.max(0, (time - previousTime) / 1000)) * settings.speed;
      previousTime = time;
      draw();
      schedule();
    });
  }

  function stop() {
    generation++;
    if (pendingFrame !== null) environment.cancelFrame(pendingFrame);
    pendingFrame = null;
    previousTime = null;
    playing = false;
  }

  function syncRestrictions() {
    if (disposed) return;
    reducedMotion = environment.reducedMotion();
    hidden = environment.hidden();
    if (reducedMotion || hidden) stop();
    notify();
  }

  const unsubscribeMotion = environment.subscribeMotion(syncRestrictions);
  const unsubscribeVisibility = environment.subscribeVisibility(syncRestrictions);
  const unsubscribeResize = environment.observeResize(draw);
  draw();
  notify();

  return {
    getSnapshot,
    play() {
      if (disposed || playing || !context || reducedMotion || hidden) return;
      playing = true;
      generation++;
      previousTime = null;
      schedule();
      notify();
    },
    pause() { if (!disposed) { stop(); notify(); } },
    reset() {
      if (disposed) return;
      stop();
      settings = { ...defaultSignalSettings };
      phase = 0;
      draw();
      notify();
    },
    update(update: Partial<SignalSettings>) {
      if (disposed) return;
      settings = normalizeSignalSettings({ ...settings, ...update });
      draw();
      notify();
    },
    dispose() {
      if (disposed) return;
      stop();
      disposed = true;
      unsubscribeMotion();
      unsubscribeVisibility();
      unsubscribeResize();
    },
  };
}

export function browserSignalEnvironment(canvas: HTMLCanvasElement): SignalEnvironment {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  return {
    requestFrame: (callback) => window.requestAnimationFrame(callback),
    cancelFrame: (id) => window.cancelAnimationFrame(id),
    pixelRatio: () => window.devicePixelRatio,
    reducedMotion: () => media.matches,
    hidden: () => document.hidden,
    subscribeMotion(callback) {
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    subscribeVisibility(callback) {
      document.addEventListener("visibilitychange", callback);
      return () => document.removeEventListener("visibilitychange", callback);
    },
    observeResize(callback) {
      const observer = new ResizeObserver(callback);
      observer.observe(canvas);
      return () => observer.disconnect();
    },
  };
}
