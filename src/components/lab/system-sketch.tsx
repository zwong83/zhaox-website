"use client";

import { useReducer } from "react";
import { initialSystemState, systemReducer, systemTrace, systemStatus, systemPaths, systemNodeLabels, systemStepDescriptions, type SystemMode, type SystemNode } from "@/lib/lab";
import styles from "@/app/lab/lab.module.css";

const nodes: readonly { id: SystemNode; x: number; y: number; subtitle: string }[] = [
  { id: "browser", x: 70, y: 100, subtitle: "The experience" },
  { id: "api", x: 260, y: 100, subtitle: "The entry point" },
  { id: "cache", x: 450, y: 100, subtitle: "A reusable answer" },
  { id: "database", x: 450, y: 250, subtitle: "The source of truth" },
];

export function SystemSketch() {
  const [state, dispatch] = useReducer(systemReducer, initialSystemState);
  const status = systemStatus(state);
  const running = status === "running";
  const trace = systemTrace(state);
  const currentNode = trace.at(-1);
  const stepDescription = state.step < 0 ? "Choose a cache scenario, then run a request to start." : systemStepDescriptions[state.mode][state.step];

  return <section className={styles.workbench} aria-label="System request simulation">
    <div className={styles.simulationBar}><span className="eyebrow">Request path / Local simulation</span><label htmlFor="cache-mode">Scenario<select id="cache-mode" value={state.mode} disabled={running} onChange={event=>dispatch({type:"mode",mode:event.target.value as SystemMode})}><option value="hit">Cache hit</option><option value="miss">Cache miss</option></select></label></div>
    <div className={styles.systemLayout}>
      <div className={styles.graphStage}>
        <svg viewBox="0 0 620 340" className={styles.systemGraph} role="img" aria-label={`Request topology. Current node: ${currentNode ? systemNodeLabels[currentNode] : "none"}.`}>
          <path d="M150 100h100m90 0h100m10 45v60" fill="none" stroke="#596680" strokeWidth="1.5" strokeDasharray="5 6" />
          <path d="m222 96 6 4-6 4m190-8 6 4-6 4m28 72 4 6 4-6" fill="none" stroke="#98a1bc" strokeWidth="1.5" />
          {nodes.map(node=><g key={node.id} data-active={currentNode===node.id} className={styles.graphNode}>
            <rect x={node.x-47} y={node.y-38} width="150" height="76" rx="12" />
            <text x={node.x+28} y={node.y-5} textAnchor="middle" className={styles.nodeTitle}>{systemNodeLabels[node.id]}</text>
            <text x={node.x+28} y={node.y+16} textAnchor="middle" className={styles.nodeSubtitle}>{node.subtitle}</text>
            {currentNode===node.id && <text x={node.x+28} y={node.y-52} textAnchor="middle" className={styles.activeNodeLabel}>CURRENT STEP</text>}
          </g>)}
        </svg>
        <p className={styles.graphCaption}>One request. Every decision visible.</p>
      </div>
      <div className={styles.tracePanel}>
        <div className={styles.traceHeading}><h2>Request trace</h2><span>{state.step<0 ? "READY" : `${state.step+1} / ${systemPaths[state.mode].length}`}</span></div>
        {trace.length===0 ? <p className={styles.traceEmpty}>Your request’s journey will appear here, one step at a time.</p> : <ol className={styles.traceList}>{trace.map((node,index)=><li key={`${index}-${node}`} aria-current={index===state.step?"step":undefined}><span className={styles.traceNumber}>{String(index+1).padStart(2,"0")}</span><div><strong>{systemNodeLabels[node]}</strong><p>{systemStepDescriptions[state.mode][index]}</p></div></li>)}</ol>}
      </div>
    </div>
    <div className={styles.controls}><div className={styles.controlFooter}>
      <p className={styles.status} role="status"><strong>{status === "complete" ? "Complete. " : running ? `Step ${state.step+1}. ` : "Ready. "}</strong>{stepDescription}</p>
      <div className={styles.actions}><button type="button" className="button-link button-link--primary" disabled={running} onClick={()=>dispatch({type:"run"})}>Run request <span aria-hidden="true">→</span></button><button type="button" className="button-link button-link--secondary" disabled={!running} onClick={()=>dispatch({type:"next"})}>Next step</button><button type="button" className={styles.resetButton} onClick={()=>dispatch({type:"reset"})}>Reset</button></div>
    </div></div>
  </section>;
}
