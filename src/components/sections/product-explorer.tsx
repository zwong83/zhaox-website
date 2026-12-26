"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollLightTrail } from "./scroll-light-trail";
import styles from "./product-explorer.module.css";

const stages = [
  ["Discover", "Who needs this?", "A hiring manager wants to see what I’ve built. An engineer wants to inspect how it works. Both should find an example in a single click.", "Two paths from the homepage", "/projects/zhaox"],
  ["Define", "What counts as success?", "A visitor should be able to follow one request from browser to database, then explain what changes when the cache already has the answer.", "Try the walkthrough", "/lab/system-sketch"],
  ["Design", "Where does attention go?", "The portrait draws the eye, so the primary action sits alongside it. On a phone the actions come first, keeping the work within reach.", "Explore the visual identity", "/brand"],
  ["Develop", "Where should the code run?", "The server builds article pages from published content. The browser handles the filters, the graphics and the experiments. Drafts stay off the device.", "Browse the writing index", "/writing"],
  ["Deliver", "What could break?", "I check navigation on narrow screens, test the keyboard path and verify that pausing motion works across pages. The main links stay usable without the canvas.", "Read the motion checklist", "/writing/motion-controls"],
  ["Evolve", "What should change next?", "My next test would be to ask a visitor to find one technical decision and explain its impact. If they get stuck, I’d revise the route they followed.", "Explore the expertise map", "/expertise"],
] as const;

const disciplines = [
  ["Product", "Turning a need into a test", "I start with the task someone needs to finish. For ZhaoX, that means getting from an introduction to a working example in one click.", "User journeys · Scope · Acceptance criteria", "Read the case study", "/projects/zhaox", 50, 11],
  ["UI / UX", "Giving the user control", "I use motion to show relationships and state. A shared pause control keeps the site readable when that movement gets in the way.", "Interaction design · Accessibility · CSS", "Explore the design lab", "/lab/design-system", 80, 30],
  ["Frontend", "Keeping interaction responsive", "Signal field draws the wave on a canvas. React handles the controls while a separate animation loop updates the points.", "React · TypeScript · Canvas", "Adjust the wave", "/lab/signal-field", 80, 70],
  ["Backend", "Defining a useful API", "I design the response around what the screen needs. Try a missing record as well as a successful request to see the difference in the contract.", "HTTP · JSON · Error handling", "Send a simulated request", "/lab/api-playground", 50, 89],
  ["Systems", "Trading freshness for speed", "A cache can save a database read, but a stale response can mislead a user. Change the lifetime and see how long an old value survives.", "Caching · Data flow · Latency", "Test a cache policy", "/lab/cache", 20, 70],
  ["AI", "Matching a question to evidence", "Ask ZhaoX ranks a small collection of portfolio answers locally. The selected answer links to its source, and weak matches get a fallback.", "Text retrieval · Relevance · Grounding", "Inspect the matching steps", "/lab/agent", 20, 30],
] as const;

export function Lifecycle() {
  const [index, select] = useState(0);
  const [, title, body, label, href] = stages[index];
  return <>
    <ScrollLightTrail>
      <ol className={styles.stages} aria-label="Product lifecycle">
        {stages.map(([name], i) => <li key={name}>
          <button type="button" aria-pressed={index === i} aria-controls="stage-info" onClick={() => select(i)}>
            <small>0{i + 1}</small>{name}
          </button>
        </li>)}
      </ol>
    </ScrollLightTrail>
    <div className={styles.insight} id="stage-info" aria-live="polite">
      <div key={index} className={styles.detail}>
        <h3>{title}</h3><p>{body}</p><Link href={href} className="text-link">{label} →</Link>
      </div>
    </div>
  </>;
}

export function ExpertiseMap() {
  const [index, select] = useState(0);
  const [name, title, body, tools, label, href] = disciplines[index];
  return <div className={styles.map}>
    <div className={styles.orbit} role="group" aria-label="Choose an area of expertise">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[22, 31, 39].map(r => <ellipse key={r} cx="50" cy="50" rx={r * .9} ry={r} />)}
        {disciplines.map(([key,,,,,,x,y], i) =>
          <line key={key} x1="50" y1="50" x2={x} y2={y} className={i === index ? styles.beam : ""} />)}
      </svg>
      <Image src="/brand/zhaox-ai-avatar.jpg" alt="" width="140" height="140" className={styles.hub} />
      {disciplines.map(([key,,,,,,x,y], i) => <button key={key} style={{left:x+"%", top:y+"%"}} type="button"
        aria-pressed={index === i} aria-controls="discipline" onClick={() => select(i)}>{key}</button>)}
    </div>
    <div id="discipline" aria-live="polite">
      <div key={index} className={styles.detail}>
        <small>0{index + 1} / {name}</small>
        <h2>{title}</h2><p>{body}</p><div className={styles.tools}>{tools}</div>
        <Link href={href} className="button-link button-link--secondary">{label} →</Link>
      </div>
    </div>
  </div>;
}
