import type { ActionIndex, PersonalityMemory } from './types';

const MEMORY_KEY = 'dwh-obsidian-memory-v1';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function createInitialMemory(): PersonalityMemory {
  return {
    energy: 0.82,
    trust: 0.52,
    curiosity: 0.72,
    confidence: 0.65,
    playfulness: 0.68,
    alertness: 0.35,
    recentActions: [],
    familiarSurfaces: {},
    toyAffinity: {},
    actionCooldowns: {},
  };
}

export function loadMemory(): PersonalityMemory {
  const base = createInitialMemory();
  if (typeof window === 'undefined') return base;
  try {
    const raw = localStorage.getItem(MEMORY_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<PersonalityMemory>;
    return {
      energy: typeof parsed.energy === 'number' ? clamp01(parsed.energy) : base.energy,
      trust: typeof parsed.trust === 'number' ? clamp01(parsed.trust) : base.trust,
      curiosity:
        typeof parsed.curiosity === 'number' ? clamp01(parsed.curiosity) : base.curiosity,
      confidence:
        typeof parsed.confidence === 'number' ? clamp01(parsed.confidence) : base.confidence,
      playfulness:
        typeof parsed.playfulness === 'number'
          ? clamp01(parsed.playfulness)
          : base.playfulness,
      alertness:
        typeof parsed.alertness === 'number' ? clamp01(parsed.alertness) : base.alertness,
      recentActions: Array.isArray(parsed.recentActions)
        ? parsed.recentActions.slice(-8)
        : [],
      familiarSurfaces:
        parsed.familiarSurfaces && typeof parsed.familiarSurfaces === 'object'
          ? parsed.familiarSurfaces
          : {},
      toyAffinity:
        parsed.toyAffinity && typeof parsed.toyAffinity === 'object'
          ? parsed.toyAffinity
          : {},
      actionCooldowns: {},
    };
  } catch {
    return base;
  }
}

export function saveMemory(mem: PersonalityMemory): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      MEMORY_KEY,
      JSON.stringify({
        energy: mem.energy,
        trust: mem.trust,
        curiosity: mem.curiosity,
        confidence: mem.confidence,
        playfulness: mem.playfulness,
        alertness: mem.alertness,
        recentActions: mem.recentActions.slice(-8),
        familiarSurfaces: mem.familiarSurfaces,
        toyAffinity: mem.toyAffinity,
      })
    );
  } catch {
    // Ignore
  }
}

export function recordActionInMemory(mem: PersonalityMemory, action: ActionIndex): boolean {
  mem.recentActions.push(action);
  if (mem.recentActions.length > 8) mem.recentActions.shift();
  const repeats = mem.recentActions.filter((a) => a === action).length;
  mem.actionCooldowns[action] = 2.5;
  return repeats >= 4;
}

export function tickMemory(
  mem: PersonalityMemory,
  dt: number,
  isResting: boolean,
  isPlaying: boolean
): void {
  if (isResting) {
    mem.energy = clamp01(mem.energy + dt * 0.045);
    mem.alertness = clamp01(mem.alertness - dt * 0.03);
  } else {
    mem.energy = clamp01(mem.energy - dt * (isPlaying ? 0.015 : 0.006));
  }

  // Natural baseline drift
  mem.curiosity = clamp01(mem.curiosity + dt * 0.004);
  mem.alertness = clamp01(mem.alertness + (0.32 - mem.alertness) * dt * 0.15);

  for (const key of Object.keys(mem.actionCooldowns)) {
    const k = Number(key);
    mem.actionCooldowns[k] = Math.max(0, mem.actionCooldowns[k] - dt);
  }
}
