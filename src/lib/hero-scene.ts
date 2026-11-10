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

// A concave silhouette extruded in Z, rendered as depth-sorted faces.
const outline = [[-0.86, -1.12], [-0.35, -1.12], [0, -0.45], [0.43, -1.12], [0.94, -1.12], [0.28, 0], [0.94, 1.12], [0.4, 1.12], [0, 0.44], [-0.43, 1.12], [-0.94, 1.12], [-0.3, 0]];

export function drawHeroScene(context: CanvasRenderingContext2D, width: number, height: number, time: number, pointer: ScenePointer) {
  context.clearRect(0, 0, width, height);
  const scale = Math.min(width * 0.225, height * 0.245);
  const cx = width * 0.53;
  const cy = height * 0.43 + Math.sin(time * 0.6) * 8;
  const project = (point: Point) => projectPoint(point, scale, cx, cy);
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

  const ringPoint = (angle: number, ring: number) => rotatePoint(
    { x: Math.cos(angle) * (1.85 + ring * 0.2), y: Math.sin(angle) * (1.85 + ring * 0.2), z: 0 },
    1.08 + ring * 0.68 + pointer.y * 0.06, -0.25 + pointer.x * 0.1, -0.28 + ring * 0.8,
  );
  const drawOrbits = (front: boolean) => {
    for (let ring = 0; ring < 2; ring++) {
      for (let i = 0; i < 100; i++) {
        const point = ringPoint(i / 100 * Math.PI * 2, ring);
        if ((point.z > 0) !== front) continue;
        const start = project(point), end = project(ringPoint((i + 1) / 100 * Math.PI * 2, ring));
        context.beginPath(); context.moveTo(start.x, start.y); context.lineTo(end.x, end.y);
        context.strokeStyle = ring ? (front ? '#7bdfff55' : '#7bdfff1f') : (front ? '#b5a4ff9c' : '#b5a4ff33');
        context.lineWidth = ring ? 0.6 : 1; context.stroke();
      }
      const orbit = ringPoint(time * (ring ? -0.2 : 0.28) + ring * 2 + 0.8, ring);
      if ((orbit.z > 0) === front) {
        const p = project(orbit);
        glow(p.x, p.y, 23, ring ? '#38d9ff80' : '#a184ffb0');
        context.beginPath(); context.arc(p.x, p.y, 2.3, 0, Math.PI * 2); context.fillStyle = '#e7edff'; context.fill();
      }
    }
  };
  drawOrbits(false);

  const transform = (x: number, y: number, z: number) => rotatePoint({ x, y, z }, -0.12 + pointer.y * 0.12, -0.38 + Math.sin(time * 0.28) * 0.2 + pointer.x * 0.22, 0.12 + Math.sin(time * 0.18) * 0.035);
  const front = outline.map(([x, y]) => transform(x, y, 0.19));
  const back = outline.map(([x, y]) => transform(x, y, -0.19));
  const faces = outline.map((_, i) => ({ vertices: [front[i], front[(i + 1) % 12], back[(i + 1) % 12], back[i]], front: false }));
  faces.push({ vertices: back, front: false }, { vertices: front, front: true });
  faces.sort((a, b) => a.vertices.reduce((s, p) => s + p.z, 0) / a.vertices.length - b.vertices.reduce((s, p) => s + p.z, 0) / b.vertices.length);
  for (const face of faces) {
    const vertices = face.vertices.map(project);
    context.beginPath(); vertices.forEach((p, i) => { if (i === 0) context.moveTo(p.x, p.y); else context.lineTo(p.x, p.y); }); context.closePath();
    const gradient = context.createLinearGradient(cx - scale, cy - scale, cx + scale, cy + scale);
    if (face.front) {
      gradient.addColorStop(0, '#f1dbff'); gradient.addColorStop(0.25, '#a688fa'); gradient.addColorStop(0.48, '#7558d8'); gradient.addColorStop(0.5, '#b5acff'); gradient.addColorStop(0.72, '#4e65d9'); gradient.addColorStop(1, '#82d9ff');
    } else {
      gradient.addColorStop(0, '#7568c9'); gradient.addColorStop(0.5, '#342d74'); gradient.addColorStop(1, '#122c69');
    }
    context.shadowColor = '#8866ff'; context.shadowBlur = face.front ? 22 : 0;
    context.fillStyle = gradient; context.fill(); context.shadowBlur = 0;
    context.strokeStyle = face.front ? '#d6d5ffbd' : '#8a8ee380'; context.lineWidth = 0.85; context.stroke();
  }
  const glint = project(front[0]); glow(glint.x, glint.y, 35, '#d1aaff66');
  drawOrbits(true);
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
