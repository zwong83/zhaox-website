"use client";

import Link from "next/link";
import { useReducer, useState } from "react";
import { answerQuestion, classifyIdea } from "@/lib/portfolio-search";
import { cacheStep, customers, getOrder, initialCache, joinOrders, orders } from "@/lib/sample-data";
import styles from "./workbench.module.css";

function Cache() {
  const [ttl, setTtl] = useState(10);
  const [state, dispatch] = useReducer(cacheStep, initialCache);
  const remaining = state.expiry - state.now;
  return <>
    <div>
      <label>Cache lifetime · {ttl}s
        <input type="range" min="0" max="30" step="5" value={ttl} onChange={e => setTtl(+e.target.value)} />
      </label>
      <div className={styles.row}>
        <button onClick={() => dispatch({type:"read",ttl})}>Read</button>
        <button onClick={() => dispatch({type:"update"})}>Update database</button>
        <button onClick={() => dispatch({type:"advance"})}>+5 seconds</button>
        <button onClick={() => {dispatch({type:"reset"}); setTtl(10);}}>Reset</button>
      </div>
    </div>
    <div role="status">
      <small>Clock · {state.now}s</small><h2>{state.status}</h2>
      <p>Database · v{state.value}</p>
      <p>Cache · {state.stored === null ? "Empty" : "v" + state.stored + (remaining > 0 ? " · expires in " + remaining + "s" : " · expired")}</p>
    </div>
  </>;
}

function Api() {
  const [id, setId] = useState("101");
  const [request, send] = useState("101");
  const {status,data} = getOrder(request);
  return <>
    <form onSubmit={e => {e.preventDefault(); send(id.trim());}}>
      <label>GET /orders/<input aria-label="Order ID" value={id} maxLength={18} onChange={e => setId(e.target.value)} /></label>
      <button>Send request</button>
    </form>
    <div role="status"><small>GET /orders/{request}</small><h2>{status}</h2><pre>{JSON.stringify(data,null,2)}</pre></div>
  </>;
}

function Database() {
  const [all, setAll] = useState(false);
  return <>
    <div>
      <small>Customers · id / name</small>
      <p>{customers.map(c => c.id + " / " + c.name).join("　")}</p>
      <small>Orders · id → customerId</small>
      <p>{orders.map(o => o.id + " → " + o.customerId).join("　")}</p>
      <div className={styles.row}>
        <button aria-pressed={!all} onClick={() => setAll(false)}>Inner join</button>
        <button aria-pressed={all} onClick={() => setAll(true)}>Left join</button>
      </div>
    </div>
    <div aria-live="polite">
      <pre>SELECT c.name, o.id{"\n"}FROM customers c{"\n"}{all?"LEFT":"INNER"} JOIN orders o ON c.id = o.customerId</pre>
      <table><thead><tr><th>Customer</th><th>Order</th></tr></thead>
        <tbody>{joinOrders(all).map(row => <tr key={row.order ?? "empty"}><td>{row.customer}</td><td>{row.order ?? "NULL"}</td></tr>)}</tbody>
      </table>
      <p>{all ? "Lin stays in the result with no order." : "Lin has no orders, so this join omits Lin."}</p>
    </div>
  </>;
}

function Design() {
  const [radius, setRadius] = useState(16);
  const [space, setSpace] = useState(24);
  const [color, setColor] = useState("#a89aff");
  const css = "border: 1px solid " + color + ";\nborder-radius: " + radius + "px;\npadding: " + space + "px;";
  return <>
    <div>
      <label>Accent<select value={color} onChange={e => setColor(e.target.value)}>
        <option value="#a89aff">Violet</option><option value="#67e8f9">Cyan</option><option value="#ffc793">Peach</option>
      </select></label>
      <label>Radius · {radius}px<input type="range" min={0} max={40} value={radius} onChange={e => setRadius(+e.target.value)}/></label>
      <label>Spacing · {space}px<input type="range" min={8} max={40} value={space} onChange={e => setSpace(+e.target.value)}/></label>
    </div>
    <div><div style={{border:"1px solid "+color,borderRadius:radius,padding:space}}>
      <small style={{color}}>ZhaoX / Lab</small><h2>Signal field</h2>
      <Link href="/lab/signal-field" style={{color}}>Try the demo →</Link>
    </div><pre>{css}</pre></div>
  </>;
}

function TextLab({builder = false}: {builder?:boolean}) {
  const [input,setInput] = useState(builder ? "A booking app for tutors" : "What technologies power the frontend?");
  const [query,run] = useState(input);
  const plan = builder ? classifyIdea(query)?.item : null;
  const match = builder ? null : answerQuestion(query);
  return <>
    <form onSubmit={e => { e.preventDefault(); run(input.trim()); }}>
      <label>{builder?"Product idea":"Portfolio question"}
        <textarea rows={3} value={input} maxLength={320} onChange={e => setInput(e.target.value)}/>
      </label>
      <button disabled={!input.trim()}>{builder?"Build a brief":"Trace question"}</button>
    </form>
    <div role="status">
      <small>{query}</small>
      {plan ? <>
        <h2>{plan.pattern}</h2><p>{plan.flow}</p><small>Risk</small><p>{plan.risk}</p><small>Success measure</small><p>{plan.measure}</p>
      </> : match ? <>
        <h2>{match.item.title}</h2>
        <p>Matched {match.terms.join(", ")} · Similarity {match.score.toFixed(3)}</p>
        <p>{match.item.text}</p><Link className="text-link" href={match.item.href}>Open source →</Link>
      </> : <p>{builder?"No template matched. Try a booking, store, tracker or assistant idea.":"No reliable match. Try a question about the stack, product process or Lab."}</p>}
    </div>
  </>;
}

const benches = {
  cache: Cache, "api-playground": Api, database: Database, "design-system": Design,
  agent: TextLab, "product-builder": () => <TextLab builder />,
};

export function Workbench({kind}: {kind:keyof typeof benches}) {
  const Experiment = benches[kind];
  return <div className={styles.bench}><Experiment /></div>;
}
