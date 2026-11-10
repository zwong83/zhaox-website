export type SignalPalette = "violet" | "cyan" | "mixed";
export type SignalSettings = { density: number; speed: number; palette: SignalPalette };
export const defaultSignalSettings: SignalSettings = { density: 24, speed: 0.6, palette: "mixed" };

function boundedNumber(value: number | undefined, fallback: number, minimum: number, maximum: number) {
  return Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, value!)) : fallback;
}

export function normalizeSignalSettings(settings: Partial<SignalSettings>): SignalSettings {
  return {
    density: Math.round(boundedNumber(settings.density, 24, 12, 48)),
    speed: boundedNumber(settings.speed, 0.6, 0.25, 1.5),
    palette: settings.palette === "violet" || settings.palette === "cyan" ? settings.palette : "mixed",
  };
}

export function signalPixelRatio(ratio: number) {
  return Number.isFinite(ratio) && ratio > 0 ? Math.min(ratio, 2) : 1;
}

export function createSignalPoints(density: number, phase: number) {
  const columns = normalizeSignalSettings({ density }).density;
  const safePhase = Number.isFinite(phase) ? phase : 0;
  return Array.from({ length: columns * 16 }, (_, index) => {
    const column = index % columns;
    const depth = Math.floor(index / columns) / 15;
    const u = column / (columns - 1);
    return {
      x: 0.1 * (1 - depth) + u * (0.8 + 0.2 * depth),
      y: 0.3 + depth * 0.38 + Math.sin(u * 9 + safePhase + depth * 2.8) * 0.12 + Math.cos(u * 5 - safePhase * 0.7) * 0.05,
      depth,
    };
  });
}

export type SystemMode = "hit" | "miss";
export type SystemNode = "browser" | "api" | "cache" | "database";
export type SystemState = { mode: SystemMode; step: number };
export type SystemAction = { type: "run" | "next" | "reset" } | { type: "mode"; mode: SystemMode };
export const initialSystemState: SystemState = { mode: "hit", step: -1 };
export const systemPaths: Record<SystemMode, readonly SystemNode[]> = {
  hit: ["browser", "api", "cache", "api", "browser"],
  miss: ["browser", "api", "cache", "database", "cache", "api", "browser"],
};

export function systemStatus(state: SystemState): "idle" | "running" | "complete" {
  if (state.step < 0) return "idle";
  return state.step === systemPaths[state.mode].length - 1 ? "complete" : "running";
}

export function systemTrace(state: SystemState) {
  return systemPaths[state.mode].slice(0, state.step + 1);
}

export function systemReducer(state: SystemState, action: SystemAction): SystemState {
  const status = systemStatus(state);
  switch (action.type) {
    case "reset": return { ...initialSystemState };
    case "mode": return status === "running" ? state : { mode: action.mode, step: -1 };
    case "run": return status === "running" ? state : { ...state, step: 0 };
    case "next": return status === "running" ? { ...state, step: state.step + 1 } : state;
  }
}

export const systemNodeLabels: Record<SystemNode, string> = {
  browser: "Browser", api: "API", cache: "Cache", database: "Database",
};

export const systemStepDescriptions: Record<SystemMode, readonly string[]> = {
  hit: [
    "The browser asks for a product.",
    "The API receives the request and checks its cache.",
    "The cache already has the requested data.",
    "The API prepares a response from the cached data.",
    "The browser receives the response. No database read was needed.",
  ],
  miss: [
    "The browser asks for a product.",
    "The API receives the request and checks its cache.",
    "The cache has no matching entry, so the request needs the database.",
    "The database provides the requested data.",
    "The result is stored in the cache for a future request.",
    "The API prepares the response.",
    "The browser receives the response after the database lookup.",
  ],
};
