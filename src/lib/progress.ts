/** Progress saved in localStorage: stars, plays, path nodes, sessions. */

export type Area = "letters" | "numbers" | "shapes" | "words" | "memory" | "music" | "drawing";

export interface AreaStats {
  plays: number;
  stars: number;
  rounds: number;
}

export interface Progress {
  areas: Record<Area, AreaStats>;
  /** node ids on the learning path that are finished, e.g. "letters-1" */
  pathDone: string[];
  sessions: number;
  lastSessionDay: string; // YYYY-MM-DD
  totalStars: number;
}

const KEY = "kidsplay-v2-progress";

const emptyArea = (): AreaStats => ({ plays: 0, stars: 0, rounds: 0 });

export function emptyProgress(): Progress {
  return {
    areas: {
      letters: emptyArea(),
      numbers: emptyArea(),
      shapes: emptyArea(),
      words: emptyArea(),
      memory: emptyArea(),
      music: emptyArea(),
      drawing: emptyArea(),
    },
    pathDone: [],
    sessions: 0,
    lastSessionDay: "",
    totalStars: 0,
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Progress;
    const base = emptyProgress();
    return {
      ...base,
      ...parsed,
      areas: { ...base.areas, ...(parsed.areas ?? {}) },
      pathDone: Array.isArray(parsed.pathDone) ? parsed.pathDone : [],
    };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage unavailable */
  }
}

/** Count one app session per calendar day-part (called once on app mount). */
export function recordSession(p: Progress): Progress {
  const today = new Date().toISOString().slice(0, 10);
  if (p.lastSessionDay !== today) {
    return { ...p, sessions: p.sessions + 1, lastSessionDay: today };
  }
  return p;
}

export function recordPlay(p: Progress, area: Area): Progress {
  const a = p.areas[area];
  return { ...p, areas: { ...p.areas, [area]: { ...a, plays: a.plays + 1 } } };
}

export function recordRound(p: Progress, area: Area, starsEarned: number): Progress {
  const a = p.areas[area];
  return {
    ...p,
    totalStars: p.totalStars + starsEarned,
    areas: {
      ...p.areas,
      [area]: { ...a, rounds: a.rounds + 1, stars: a.stars + starsEarned },
    },
  };
}

export function recordPathNode(p: Progress, nodeId: string): Progress {
  if (p.pathDone.includes(nodeId)) return p;
  return { ...p, pathDone: [...p.pathDone, nodeId] };
}

export function resetProgress(): Progress {
  const p = emptyProgress();
  saveProgress(p);
  return p;
}
