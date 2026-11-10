import assert from 'node:assert/strict';
import { test } from 'node:test';
import { normalizeSignalSettings, defaultSignalSettings, signalPixelRatio, createSignalPoints, initialSystemState, systemReducer, systemTrace, systemStatus, systemPaths } from '../src/lib/lab.ts';

test('T09: signal settings clamp boundaries, round density and replace non-finite input', () => {
  for (const [density, expected] of [[11,12],[12,12],[24,24],[48,48],[49,48],[23.6,24],[NaN,24],[Infinity,24],[-Infinity,24]]) {
    assert.equal(normalizeSignalSettings({density}).density, expected);
  }
  for (const [speed, expected] of [[.24,.25],[.25,.25],[.6,.6],[1.5,1.5],[1.51,1.5],[NaN,.6],[Infinity,.6],[-Infinity,.6]]) {
    assert.equal(normalizeSignalSettings({speed}).speed, expected);
  }
  assert.equal(normalizeSignalSettings({palette:'not-a-palette'}).palette, 'mixed');
  assert.deepEqual(normalizeSignalSettings({}), defaultSignalSettings);
  const input = Object.freeze({density:70,speed:4,palette:'cyan'});
  normalizeSignalSettings(input);
  assert.equal(input.density,70);
});

test('T09: positive fractional DPR is preserved by the upper-only cap', () => {
  for (const ratio of [0.001,0.5,0.75,1.25]) assert.equal(signalPixelRatio(ratio),ratio);
});

test('T09: DPR is finite and capped at two; wave geometry is bounded and deterministic', () => {
  for (const [input,expected] of [[1,1],[2,2],[3,2],[0,1],[-0.5,1],[NaN,1],[Infinity,1],[-Infinity,1]]) assert.equal(signalPixelRatio(input),expected);
  const points = createSignalPoints(48,1.25);
  assert.equal(points.length,768);
  assert.deepEqual(points,createSignalPoints(48,1.25));
  assert.notDeepEqual(points,createSignalPoints(48,2));
  assert.equal(createSignalPoints(100,0).length,768);
  for(const p of points) assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.depth>=0&&p.depth<=1);
});

for(const mode of ['hit','miss']) {
  test(`T14: ${mode} follows its complete path, trace prefix, and terminal boundary`,()=>{
    let state={mode,step:-1};
    assert.deepEqual(systemReducer(state,{type:'next'}),state);
    state=systemReducer(state,{type:'run'});
    for(let step=0;step<systemPaths[mode].length;step++) {
      assert.equal(state.step,step);
      assert.deepEqual(systemTrace(state),systemPaths[mode].slice(0,step+1));
      assert.equal(systemTrace(state).at(-1),systemPaths[mode][step]);
      if(step<systemPaths[mode].length-1) {
        assert.equal(systemStatus(state),'running');
        state=systemReducer(state,{type:'next'});
      }
    }
    assert.equal(systemStatus(state),'complete');
    assert.deepEqual(systemReducer(state,{type:'next'}),state);
    assert.deepEqual(systemTrace(systemReducer(state,{type:'run'})),['browser']);
  });
}

test('T15: mode/run locks, non-running mode resets, rerun and reset are immutable',()=>{
  const idle=Object.freeze({...initialSystemState});
  const running=Object.freeze(systemReducer(idle,{type:'run'}));
  assert.deepEqual(systemReducer(running,{type:'mode',mode:'miss'}),running);
  assert.deepEqual(systemReducer(running,{type:'run'}),running);
  const complete=Object.freeze({mode:'miss',step:6});
  assert.deepEqual(systemReducer(complete,{type:'mode',mode:'hit'}),{mode:'hit',step:-1});
  assert.deepEqual(systemReducer(idle,{type:'mode',mode:'miss'}),{mode:'miss',step:-1});
  for(const state of [idle,running,complete]) {
    assert.deepEqual(systemReducer(state,{type:'reset'}),initialSystemState);
    assert.deepEqual(systemTrace(systemReducer(state,{type:'reset'})),[]);
  }
  assert.deepEqual(idle,{mode:'hit',step:-1});
});
