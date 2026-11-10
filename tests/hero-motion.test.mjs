import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

fs.mkdirSync('.next', { recursive: true });
const directory = fs.mkdtempSync(path.resolve('.next', 'hero-motion-test-'));
const file = path.join(directory, 'hero-scene.js');
fs.writeFileSync(file, ts.transpileModule(fs.readFileSync('src/lib/hero-scene.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText);
const { createHeroMotion, rotatePoint, projectPoint, drawHeroScene } = createRequire(import.meta.url)(file);

function harness(initial = {}) {
  const queue = new Map(), draws = [];
  let id = 0;
  const runtime = createHeroMotion(time => draws.push(time), {
    request(callback) { queue.set(++id, callback); return id; },
    cancel(key) { queue.delete(key); },
  }, { paused: false, reduced: false, visible: true, inView: true, ...initial });
  return { runtime, queue, draws, frame(time) { const callbacks = [...queue.values()]; queue.clear(); callbacks.forEach(callback => callback(time)); } };
}

test('3D rotation preserves distances and projection gives near geometry greater scale', () => {
  const input = { x: 1, y: 2, z: 3 };
  const rotated = rotatePoint(input, 0.4, -0.8, 0.2);
  assert.ok(Math.abs(rotated.x ** 2 + rotated.y ** 2 + rotated.z ** 2 - 14) < 1e-10);
  assert.ok(projectPoint({ x: 1, y: 0, z: 1 }, 100, 0, 0).x > projectPoint({ x: 1, y: 0, z: -1 }, 100, 0, 0).x);
  assert.deepEqual(input, { x: 1, y: 2, z: 3 });
});

test('motion has one loop, a 30fps ceiling and bounded time after long frame gaps', () => {
  const h = harness();
  assert.deepEqual(h.draws, [0]); assert.equal(h.queue.size, 1);
  h.frame(0); h.frame(16); h.frame(32); assert.equal(h.draws.length, 2);
  h.frame(34); assert.equal(h.draws.length, 3);
  h.frame(10000); assert.ok(h.draws.at(-1) <= 0.1141);
  h.runtime.update({ inView: true }); h.runtime.update({ visible: true });
  assert.equal(h.queue.size, 1); h.runtime.dispose();
});

test('reduced motion draws a still frame and never schedules; runtime preference stops playback', () => {
  const h = harness({ reduced: true });
  assert.deepEqual(h.draws, [0]); assert.equal(h.queue.size, 0);
  h.runtime.redraw(); assert.deepEqual(h.draws, [0, 0]);
  h.runtime.update({ reduced: false }); assert.equal(h.queue.size, 1);
  h.frame(0); h.frame(40);
  h.runtime.update({ reduced: true }); assert.equal(h.queue.size, 0);
  h.runtime.dispose();
});

test('hidden and offscreen stop rendering; manual pause survives visibility and preference changes', () => {
  const h = harness({ inView: false }); assert.equal(h.queue.size, 0);
  h.runtime.update({ inView: true }); assert.equal(h.queue.size, 1);
  h.runtime.update({ visible: false }); assert.equal(h.queue.size, 0);
  h.runtime.update({ visible: true }); assert.equal(h.queue.size, 1);
  h.runtime.update({ paused: true });
  h.runtime.update({ inView: false }); h.runtime.update({ inView: true, visible: true, reduced: false });
  assert.equal(h.queue.size, 0);
  h.runtime.update({ paused: false }); assert.equal(h.queue.size, 1);
  h.runtime.dispose();
});

test('stale frames cannot resurrect paused or disposed loops; restart preserves phase', () => {
  const h = harness(); h.frame(0); h.frame(40);
  const stale = [...h.queue.values()][0];
  h.runtime.update({ paused: true }); h.runtime.update({ paused: false });
  const count = h.draws.length; stale(400);
  assert.equal(h.draws.length, count); assert.equal(h.queue.size, 1);
  h.frame(1000); assert.equal(h.draws.at(-1), 0.04);
  const late = [...h.queue.values()][0]; h.runtime.dispose();
  late(2000); h.runtime.redraw(); h.runtime.update({ paused: false });
  assert.equal(h.queue.size, 0); assert.equal(h.draws.length, count + 1);
});

test('actual scene renderer draws bounded finite geometry across narrow/wide viewports', () => {
  for (const [width, height] of [[280, 352], [768, 540], [1, 1]]) {
    let points = 0;
    const numeric = (...args) => { assert.ok(args.every(Number.isFinite)); points++; };
    const gradient = () => ({ addColorStop() {} });
    const context = { clearRect: numeric, fillRect: numeric, moveTo: numeric, lineTo: numeric, arc: numeric, beginPath() {}, closePath() {}, fill() {}, stroke() {}, createRadialGradient: gradient, createLinearGradient: gradient };
    drawHeroScene(context, width, height, 10, { x: -1, y: 1 });
    assert.ok(points > 1000 && points < 3000);
  }
});
