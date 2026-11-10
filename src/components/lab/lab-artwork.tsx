import { createSignalPoints } from "@/lib/lab";

export function LabArtwork({ kind }: { kind: "signal-field" | "system-sketch" }) {
  if (kind === "signal-field") {
    return <svg viewBox="0 0 600 300" fill="none" aria-hidden="true">
      {createSignalPoints(36, 0.4).map((point, index) => <circle key={index} cx={point.x * 600} cy={point.y * 300} r={1 + point.depth * 1.5} fill={`hsl(${275 - point.x * 85} 95% 76%)`} opacity={0.35 + point.depth * 0.65} />)}
    </svg>;
  }
  return <svg viewBox="0 0 600 300" fill="none" aria-hidden="true">
    <path d="M110 150h100m80 0h100m80 0h40" stroke="#6b6be2" strokeWidth="1.5" strokeDasharray="4 6" />
    <path d="M250 150V70h180v80" stroke="#22d3ee" strokeOpacity=".35" strokeWidth="1.5" />
    {[{x:70,label:"BROWSER"},{x:230,label:"API"},{x:410,label:"CACHE"}].map(({x,label})=><g key={label}>
      <rect x={x-28} y="112" width="100" height="76" rx="12" fill="#111729" stroke={label==="API"?"#b3a0fa":"#586789"} />
      <rect x={x+7} y="128" width="30" height="24" rx="4" stroke={label==="CACHE"?"#22d3ee":"#b3a0fa"} />
      <text x={x+22} y="173" textAnchor="middle" fill="#c7cde3" fontSize="10" fontFamily="monospace">{label}</text>
    </g>)}
    <circle cx="170" cy="150" r="4" fill="#a78bfa" /><circle cx="350" cy="150" r="4" fill="#22d3ee" />
  </svg>;
}
