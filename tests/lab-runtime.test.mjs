import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

fs.mkdirSync('.next',{recursive:true});
const directory = fs.mkdtempSync(path.resolve('.next','lab-runtime-test-'));
for(const name of ['lab','signal-runtime']) {
  const source=fs.readFileSync(`src/lib/${name}.ts`,'utf8');
  fs.writeFileSync(path.join(directory,`${name}.js`),ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText);
}
const { createSignalRuntime }=createRequire(import.meta.url)(path.join(directory,'signal-runtime.js'));

function harness({available=true,reduced=false,hidden=false}={}) {
  let nextId=1;
  const frames=new Map();
  const events={motion:new Set(),visibility:new Set(),resize:new Set()};
  const draws=[]; const transforms=[]; const snapshots=[];
  const context={setTransform:(...args)=>transforms.push(args),clearRect:()=>draws.push('draw'),beginPath(){},moveTo(){},lineTo(){},stroke(){},arc(){},fill(){},createLinearGradient:()=>({addColorStop(){}})};
  const canvas={width:0,height:0,getContext:()=>available?context:null,getBoundingClientRect:()=>({width:640,height:360})};
  const subscribe=(name,cb)=>{events[name].add(cb);return()=>events[name].delete(cb);};
  const env={requestFrame:cb=>{const id=nextId++;frames.set(id,cb);return id;},cancelFrame:id=>frames.delete(id),pixelRatio:()=>3,reducedMotion:()=>reduced,hidden:()=>hidden,subscribeMotion:cb=>subscribe('motion',cb),subscribeVisibility:cb=>subscribe('visibility',cb),observeResize:cb=>subscribe('resize',cb)};
  const runtime=createSignalRuntime(canvas,env,s=>snapshots.push(s));
  return {runtime,canvas,frames,draws,transforms,events,snapshots,
    frame(time){const queued=[...frames.values()];frames.clear();queued.forEach(cb=>cb(time));},
    motion(value){reduced=value;events.motion.forEach(cb=>cb());},
    visibility(value){hidden=value;events.visibility.forEach(cb=>cb());},
    resize(){events.resize.forEach(cb=>cb());},
  };
}

test('T10: initial and changed static frame, capped DPR and non-accumulating resize',()=>{
  const h=harness();
  assert.equal(h.draws.length,1);
  assert.equal(h.frames.size,0);
  assert.equal(h.canvas.width,1280);
  assert.deepEqual(h.runtime.getSnapshot().settings,{density:24,speed:.6,palette:'mixed'});
  h.runtime.update({density:36,palette:'cyan'});
  assert.equal(h.draws.length,2);
  assert.equal(h.runtime.getSnapshot().settings.density,36);
  h.resize(); h.resize();
  assert.equal(h.draws.length,4);
  assert.ok(h.transforms.every(t=>t[0]===2&&t[3]===2));
  h.runtime.dispose();
});

test('T10/T13: playback uses one loop, phase survives pause, reset restores defaults',()=>{
  const h=harness(); h.runtime.play(); h.runtime.play();
  assert.equal(h.frames.size,1);
  h.frame(0); h.frame(30);
  const phase=h.runtime.getSnapshot().phase;
  assert.ok(phase>0);
  h.runtime.pause(); assert.equal(h.frames.size,0);
  assert.equal(h.runtime.getSnapshot().phase,phase);
  h.runtime.play(); h.frame(1000); h.frame(1030);
  assert.ok(h.runtime.getSnapshot().phase>phase);
  h.runtime.update({density:48,speed:1.5,palette:'violet'});
  h.runtime.reset();
  assert.deepEqual(h.runtime.getSnapshot().settings,{density:24,speed:.6,palette:'mixed'});
  assert.equal(h.runtime.getSnapshot().phase,0);
  assert.equal(h.runtime.getSnapshot().playing,false);
  assert.equal(h.frames.size,0);
  h.runtime.dispose();
});

test('T11: unavailable canvas reports fallback and does not schedule or retry',()=>{
  const h=harness({available:false});
  assert.equal(h.runtime.getSnapshot().available,false);
  assert.equal(h.snapshots.at(-1)?.available,false);
  h.runtime.play();h.runtime.update({density:40});h.resize();
  assert.equal(h.frames.size,0);assert.equal(h.draws.length,0);
  h.runtime.dispose();
});

test('T12: reduced motion prevents playback but retains static controls; runtime change stops it',()=>{
  const h=harness({reduced:true});
  h.runtime.play();assert.equal(h.frames.size,0);
  h.runtime.update({density:36});assert.equal(h.draws.length,2);
  assert.equal(h.runtime.getSnapshot().reducedMotion,true);
  h.motion(false);h.runtime.play();assert.equal(h.frames.size,1);
  h.motion(true);assert.equal(h.frames.size,0);assert.equal(h.runtime.getSnapshot().playing,false);
  h.runtime.dispose();
});

test('T12: hidden stops playback and visible requires explicit resume',()=>{
  const h=harness();h.runtime.play();h.visibility(true);
  assert.equal(h.frames.size,0);assert.equal(h.runtime.getSnapshot().playing,false);
  h.runtime.play();assert.equal(h.frames.size,0);
  h.visibility(false);assert.equal(h.frames.size,0);
  h.runtime.play();assert.equal(h.frames.size,1);h.runtime.dispose();
});

test('T13: dispose releases all resources and stale callbacks cannot draw; remount starts clean',()=>{
  const h=harness();h.runtime.play();
  const lateFrame=[...h.frames.values()][0];
  h.runtime.pause();h.runtime.play();h.runtime.pause();h.runtime.play();
  assert.equal(h.frames.size,1);
  h.runtime.dispose();const count=h.draws.length;
  assert.equal(h.frames.size,0);
  for(const listeners of Object.values(h.events)) assert.equal(listeners.size,0);
  lateFrame?.(200);h.frame(250);h.runtime.play();h.runtime.update({density:12});
  assert.equal(h.draws.length,count);
  assert.equal(h.frames.size,0);
  const fresh=harness();assert.equal(fresh.runtime.getSnapshot().phase,0);assert.equal(fresh.frames.size,0);fresh.runtime.dispose();
});
