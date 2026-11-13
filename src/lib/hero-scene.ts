type Point = { x: number; y: number; z: number };
export type ScenePointer = { x: number; y: number };

export function rotatePoint(point: Point, x: number, y: number, z: number): Point {
  const py = point.y * Math.cos(x) - point.z * Math.sin(x);
  const pz = point.y * Math.sin(x) + point.z * Math.cos(x);
  const px = point.x * Math.cos(y) + pz * Math.sin(y);
  const depth = -point.x * Math.sin(y) + pz * Math.cos(y);
  return { x: px * Math.cos(z) - py * Math.sin(z), y: px * Math.sin(z) + py * Math.cos(z), z: depth };
}

export function projectPoint(point: Point, scale: number, cx: number, cy: number) {
  const perspective = 5 / Math.max(0.5, 5 - point.z);
  return { x: cx + point.x * scale * perspective, y: cy + point.y * scale * perspective };
}

export function drawHeroScene(context: CanvasRenderingContext2D, width: number, height: number, time: number, pointer: ScenePointer) {
  context.clearRect(0, 0, width, height);
  const scale = Math.min(width * 0.225, height * 0.245);
  const cx = width * 0.53;
  const cy = height * 0.43 + Math.sin(time * 0.6) * 8;
  const glow = (x: number, y: number, radius: number, color: string) => {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color); gradient.addColorStop(1, 'transparent');
    context.fillStyle = gradient; context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  };
  glow(cx - scale * 0.7, cy, scale * 2.4, '#784bff24');
  glow(cx + scale, height * 0.78, scale * 2.1, '#138eff22');

  for (let i = 0; i < 65; i++) {
    const x = ((i * 137.507 + 19) % 997) / 997 * width;
    const y = ((i * 73.31 + 43) % 853) / 853 * height * 0.9;
    context.fillStyle = `rgba(174,187,255,${0.14 + (Math.sin(time * 0.4 + i) + 1) * 0.12})`;
    context.fillRect(x, y, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
  }

  // Moving light surface: bounded 20 × 44 points, no textures or image assets.
  for (let row = 0; row < 20; row++) {
    const depth = row / 19;
    context.beginPath();
    const points = Array.from({ length: 44 }, (_, column) => {
      const u = column / 43;
      return {
        x: (u * 1.3 - 0.15) * width + pointer.x * depth * 9,
        y: height * (0.68 + depth * 0.3) + Math.sin(u * 9 - time * 0.6 + depth * 3) * (14 + depth * 26) + Math.cos(u * 5 + time * 0.3) * 9,
      };
    });
    points.forEach((point, index) => { if (index === 0) context.moveTo(point.x, point.y); else context.lineTo(point.x, point.y); });
    context.strokeStyle = `rgba(125,119,255,${0.025 + depth * 0.07})`; context.lineWidth = 0.6; context.stroke();
    points.forEach((point, index) => {
      context.beginPath(); context.arc(point.x, point.y, 0.5 + depth * 0.95, 0, Math.PI * 2);
      context.fillStyle = `hsla(${275 - index / 43 * 88},95%,72%,${0.13 + depth * 0.48})`; context.fill();
    });
  }

}

type Scheduler = { request: (callback: (time: number) => void) => number; cancel: (id: number) => void };
export type MotionState = { paused: boolean; reduced: boolean; visible: boolean; inView: boolean };

// Own one throttled loop; obsolete callbacks cannot revive it after pause/disposal.
export function createHeroMotion(draw: (time: number) => void, scheduler: Scheduler, initial: MotionState) {
  let state = { ...initial };
  let frame: number | null = null;
  let previous: number | null = null;
  let elapsed = 0;
  let generation = 0;
  let disposed = false;
  const active = () => !disposed && !state.paused && !state.reduced && state.visible && state.inView;
  function schedule() {
    const token = generation;
    frame = scheduler.request(time => {
      if (!active() || token !== generation) return;
      frame = null;
      if (previous === null || time - previous >= 1000 / 30) {
        if (previous !== null) elapsed += Math.min((time - previous) / 1000, 0.08);
        previous = time; draw(elapsed);
      }
      schedule();
    });
  }
  function sync() {
    generation++;
    if (frame !== null) scheduler.cancel(frame);
    frame = null; previous = null;
    if (active()) schedule();
  }
  draw(0); sync();
  return {
    update(next: Partial<MotionState>) { if (disposed) return; state = { ...state, ...next }; sync(); },
    redraw() { if (!disposed) draw(elapsed); },
    dispose() { disposed = true; sync(); },
  };
}
