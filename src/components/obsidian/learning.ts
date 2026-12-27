import type { ActionIndex } from './types';

const STORAGE_KEY = 'dwh-obsidian-learning-v1';
const MAX_BIAS = 0.45;
const LEARNING_RATE = 0.012;
const DECAY_TOWARD_BASELINE = 0.996;

export type RewardEvent =
  | 'toy_capture'
  | 'jump_success'
  | 'positive_interaction'
  | 'novel_surface'
  | 'balance_or_rest'
  | 'excessive_repetition'
  | 'failed_action'
  | 'collision'
  | 'usability_interference';

export const REWARD_TABLE: Record<RewardEvent, number> = {
  toy_capture: 3,
  jump_success: 2,
  positive_interaction: 1.5,
  novel_surface: 1.5,
  balance_or_rest: 1,
  excessive_repetition: -0.5,
  failed_action: -1,
  collision: -1.5,
  usability_interference: -10,
};

export interface LearningState {
  biasDeltas: number[];
  lastSavedAt: number;
}

export function createInitialLearningState(): LearningState {
  return {
    biasDeltas: new Array<number>(8).fill(0),
    lastSavedAt: 0,
  };
}

export function loadLearningState(): LearningState {
  if (typeof window === 'undefined') return createInitialLearningState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialLearningState();
    const parsed = JSON.parse(raw) as Partial<LearningState>;
    if (
      Array.isArray(parsed.biasDeltas) &&
      parsed.biasDeltas.length === 8 &&
      parsed.biasDeltas.every((v) => typeof v === 'number' && Number.isFinite(v))
    ) {
      return {
        biasDeltas: parsed.biasDeltas.map((v) =>
          Math.max(-MAX_BIAS, Math.min(MAX_BIAS, v))
        ),
        lastSavedAt: typeof parsed.lastSavedAt === 'number' ? parsed.lastSavedAt : 0,
      };
    }
  } catch {
    // Ignore malformed local storage
  }
  return createInitialLearningState();
}

export function saveLearningState(state: LearningState): void {
  if (typeof window === 'undefined') return;
  try {
    state.lastSavedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota or private mode
  }
}

export function applyBoundedReward(
  state: LearningState,
  action: ActionIndex,
  event: RewardEvent
): void {
  const reward = REWARD_TABLE[event];
  // Gentle decay across all actions prevents catastrophic forgetting / drift
  for (let i = 0; i < 8; i++) {
    state.biasDeltas[i] *= DECAY_TOWARD_BASELINE;
  }
  const next = state.biasDeltas[action] + reward * LEARNING_RATE;
  state.biasDeltas[action] = Math.max(-MAX_BIAS, Math.min(MAX_BIAS, next));
}

export function clearLearningState(): LearningState {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return createInitialLearningState();
}
