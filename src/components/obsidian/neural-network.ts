import rawPolicy from '../../../public/models/obsidian-policy-v21.json';
import type { ActionIndex, PolicyModel } from './types';

export interface ValidatedPolicy {
  model: PolicyModel;
  isValid: boolean;
}

export function validatePolicyModel(data: unknown): ValidatedPolicy {
  const candidate = data as Partial<PolicyModel> | null;
  if (
    !candidate ||
    !Array.isArray(candidate.architecture) ||
    candidate.architecture.length !== 3 ||
    candidate.architecture[0] !== 10 ||
    candidate.architecture[1] !== 16 ||
    candidate.architecture[2] !== 8 ||
    !Array.isArray(candidate.weights) ||
    candidate.weights.length !== 4
  ) {
    throw new Error('Invalid Obsidian policy architecture: expected [10, 16, 8]');
  }

  const [W, b, O, d] = candidate.weights;
  const validShapes =
    Array.isArray(W) &&
    W.length === 10 &&
    W.every((row) => Array.isArray(row) && row.length === 16 && row.every(Number.isFinite)) &&
    Array.isArray(b) &&
    b.length === 16 &&
    b.every(Number.isFinite) &&
    Array.isArray(O) &&
    O.length === 16 &&
    O.every((row) => Array.isArray(row) && row.length === 8 && row.every(Number.isFinite)) &&
    Array.isArray(d) &&
    d.length === 8 &&
    d.every(Number.isFinite);

  if (!validShapes) {
    throw new Error('Invalid Obsidian policy weight dimensions or non-finite values');
  }

  return {
    model: candidate as PolicyModel,
    isValid: true,
  };
}

let cachedPolicy: PolicyModel | null = null;

export function getObsidianPolicy(): PolicyModel {
  if (!cachedPolicy) {
    cachedPolicy = validatePolicyModel(rawPolicy).model;
  }
  return cachedPolicy;
}

/**
 * Computes hard feasibility mask matching train_obsidian_v21.py rules
 * plus physical/environmental safety constraints.
 */
export function computeFeasibilityMask(
  features: number[],
  extra?: {
    hasToy?: boolean;
    canJump?: boolean;
    canChase?: boolean;
    canSeekAffection?: boolean;
    mustBalance?: boolean;
  }
): boolean[] {
  const [
    cursorProximity,
    cursorSpeed,
    toyAvailable,
    toyReachable,
    jumpReachable,
    edgeRisk,
    _energy,
    _trust,
    _novelty,
    collisionRisk,
  ] = features;

  const stealFeasible =
    toyAvailable > 0.35 && toyReachable > 0.45 && (extra?.hasToy ?? true);
  const chaseFeasible =
    cursorProximity > 0.25 && cursorSpeed < 0.8 && (extra?.canChase ?? true);
  const jumpFeasible =
    jumpReachable > 0.55 &&
    edgeRisk < 0.65 &&
    collisionRisk < 0.65 &&
    (extra?.canJump ?? true);
  const affectionFeasible =
    cursorProximity > 0.4 &&
    cursorSpeed < 0.45 &&
    (extra?.canSeekAffection ?? true);

  return [
    true, // 0: Explore
    stealFeasible, // 1: Steal toy
    chaseFeasible, // 2: Chase cursor
    jumpFeasible, // 3: Jump
    affectionFeasible, // 4: Seek affection
    true, // 5: Rest
    cursorProximity > 0.15 || collisionRisk > 0.35, // 6: Retreat
    edgeRisk > 0.35 || (extra?.mustBalance ?? false), // 7: Balance
  ];
}

export function forwardPolicy(
  features: number[],
  mask: boolean[],
  biasDeltas: number[],
  policy: PolicyModel = getObsidianPolicy()
): number[] {
  const [W, b, O, d] = policy.weights;

  // Hidden layer: tanh(x @ W + b)
  const hidden = new Array<number>(16);
  for (let j = 0; j < 16; j++) {
    let sum = b[j];
    for (let i = 0; i < 10; i++) {
      sum += features[i] * W[i][j];
    }
    hidden[j] = Math.tanh(sum);
  }

  // Output logits with hard feasibility masking + bounded adaptation bias
  const logits = new Array<number>(8);
  let maxLogit = -Infinity;
  for (let k = 0; k < 8; k++) {
    if (!mask[k]) {
      logits[k] = -1e9;
      continue;
    }
    let sum = d[k] + (biasDeltas[k] || 0);
    for (let j = 0; j < 16; j++) {
      sum += hidden[j] * O[j][k];
    }
    logits[k] = sum;
    if (sum > maxLogit) maxLogit = sum;
  }

  // Masked softmax
  const probs = new Array<number>(8).fill(0);
  let denom = 0;
  for (let k = 0; k < 8; k++) {
    if (!mask[k]) continue;
    const p = Math.exp(logits[k] - maxLogit);
    probs[k] = p;
    denom += p;
  }

  if (denom <= 0) {
    probs[5] = 1; // Safe fallback: Rest
    return probs;
  }

  for (let k = 0; k < 8; k++) {
    probs[k] /= denom;
  }
  return probs;
}

export function sampleAction(probs: number[], rng: () => number = Math.random): ActionIndex {
  let r = rng();
  for (let i = 0; i < probs.length; i++) {
    r -= probs[i];
    if (r <= 0) return i as ActionIndex;
  }
  return 5;
}
