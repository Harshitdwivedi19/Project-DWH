import { checkEdgeRisk, computeCollisionRisk } from './collisions';
import { computeCursorProximity } from './cursor';
import type { EnvironmentSnapshot } from './environment';
import { applyBoundedReward, saveLearningState, type LearningState } from './learning';
import { recordActionInMemory, saveMemory, tickMemory } from './memory';
import { findJumpTarget, findNextHopToward } from './navigation';
import {
  computeFeasibilityMask,
  forwardPolicy,
  getObsidianPolicy,
  sampleAction,
} from './neural-network';
import { launchJump } from './physics';
import { detachToy } from './toys';
import type {
  ActionIndex,
  CatPhysicsBody,
  CursorState,
  NavEdge,
  PersonalityMemory,
  ToyEntity,
} from './types';

export interface BehaviourController {
  currentAction: ActionIndex;
  decisionTimer: number;
  stridePhase: number;
  blinkTimer: number;
  blinkAmount: number;
  desiredVx: number;
  saveCounter: number;
  pointContactCooldown: number;
  pointingAtContact: boolean;
  carryingCursor: boolean;
  carryTimer: number;
}

export function createBehaviourController(): BehaviourController {
  return {
    currentAction: 0,
    decisionTimer: 0.4,
    stridePhase: 0,
    blinkTimer: 2.8,
    blinkAmount: 0,
    desiredVx: 0,
    saveCounter: 0,
    pointContactCooldown: 12,
    pointingAtContact: false,
    carryingCursor: false,
    carryTimer: 0,
  };
}

export function triggerGuideToContact(
  ctrl: BehaviourController,
  body: CatPhysicsBody
): void {
  if (typeof document === 'undefined') return;
  const contactEl =
    document.querySelector<HTMLElement>('#contact .btn-dark') ||
    document.querySelector<HTMLElement>('header a[href="/#contact"]');
  if (!contactEl) return;

  ctrl.pointingAtContact = true;
  ctrl.carryingCursor = true;
  ctrl.carryTimer = 3.2;
  ctrl.decisionTimer = 6.5;
  ctrl.pointContactCooldown = 14;
  document.body.style.cursor = 'none';

  // Smoothly scroll the Contact section into view while Obsidian carries the cursor there
  contactEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const rect = contactEl.getBoundingClientRect();
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const targetX = Math.max(40, rect.left - 34);
  const targetY = rect.top + scrollY;

  if (Math.abs(targetY - body.y) > 80 && body.grounded) {
    launchJump(body, targetX, targetY, null);
  }
}

export function stepBehaviour(
  ctrl: BehaviourController,
  body: CatPhysicsBody,
  env: EnvironmentSnapshot,
  graph: Map<string, NavEdge[]>,
  cursor: CursorState,
  toys: ToyEntity[],
  memory: PersonalityMemory,
  learning: LearningState,
  dt: number
): void {
  const isResting = body.posture === 'sleep' || body.posture === 'loaf' || body.posture === 'sit';
  const isPlaying = ctrl.currentAction === 1 || ctrl.currentAction === 2;
  tickMemory(memory, dt, isResting, isPlaying);
  ctrl.pointContactCooldown = Math.max(0, ctrl.pointContactCooldown - dt);

  if (ctrl.carryingCursor) {
    ctrl.carryTimer -= dt;
    if (ctrl.carryTimer <= 0) {
      ctrl.carryingCursor = false;
      if (typeof document !== 'undefined') document.body.style.cursor = '';
    }
  }

  // Natural blinking
  ctrl.blinkTimer -= dt;
  if (ctrl.blinkTimer <= 0) {
    ctrl.blinkAmount = 1;
    ctrl.blinkTimer = 2.4 + Math.random() * 3.8;
  } else {
    ctrl.blinkAmount = Math.max(0, ctrl.blinkAmount - dt * 7);
  }

  // Advance gait stride phase proportional to actual ground speed
  if (body.grounded && Math.abs(body.vx) > 6) {
    ctrl.stridePhase = (ctrl.stridePhase + Math.abs(body.vx) * dt * 0.14) % (Math.PI * 2);
  }

  // Check if cursor startled Obsidian
  const cursorProx = computeCursorProximity(cursor, body.x, body.y);
  if (cursorProx > 0.55 && cursor.speed > 0.72 && body.grounded && ctrl.currentAction !== 6) {
    ctrl.currentAction = 6; // Retreat
    ctrl.decisionTimer = 1.4;
    memory.alertness = Math.min(1, memory.alertness + 0.35);
    body.posture = 'run';
  }

  // Gentle cursor interaction increases trust
  if (cursorProx > 0.45 && cursor.speed > 0.03 && cursor.speed < 0.35) {
    memory.trust = Math.min(1, memory.trust + dt * 0.025);
  }

  // Decision tick
  ctrl.decisionTimer -= dt;
  if (ctrl.decisionTimer <= 0 && body.grounded && body.jumpPhase !== 'airborne') {
    const edgeRisk = checkEdgeRisk(body, env.surfaces);
    const collisionRisk = computeCollisionRisk(body, env.exclusions, env.viewportWidth);

    // Toy availability & reachability (boosted when a toy is near the viewport)
    const nearestToy = findNearestToy(toys, body.x, body.y);
    const toyDist = nearestToy ? Math.hypot(nearestToy.x - body.x, nearestToy.y - body.y) : Infinity;
    const toyAvailable = nearestToy ? 0.92 : 0;
    const toyReachable =
      toyDist < 480 ? 0.92 : nearestToy ? 0.5 : 0;

    // Jump reachability
    const jumpCandidate = findJumpTarget(
      body.surfaceId,
      env.surfaces,
      graph,
      body.facing,
      body.x,
      body.y
    );
    const jumpReachable = jumpCandidate ? 0.82 : 0.15;

    // Surface novelty
    const fam = body.surfaceId ? memory.familiarSurfaces[body.surfaceId] || 0 : 0;
    const novelty = Math.max(0.1, 1 - fam);
    if (body.surfaceId) {
      memory.familiarSurfaces[body.surfaceId] = Math.min(1, fam + 0.08);
      if (fam === 0) {
        applyBoundedReward(learning, ctrl.currentAction, 'novel_surface');
      }
    }

    const features = [
      cursorProx,
      cursor.speed,
      toyAvailable,
      toyReachable,
      jumpReachable,
      edgeRisk,
      memory.energy,
      memory.trust,
      novelty,
      collisionRisk,
    ];

    const mask = computeFeasibilityMask(features, {
      hasToy: Boolean(nearestToy),
      canJump: Boolean(jumpCandidate) && memory.energy > 0.25,
      canChase: cursor.isInside && memory.playfulness > 0.25,
      canSeekAffection: cursor.isInside && memory.trust > 0.35,
      mustBalance: edgeRisk > 0.45,
    });

    const policy = getObsidianPolicy();
    const probs = forwardPolicy(features, mask, learning.biasDeltas, policy);
    const nextAction = sampleAction(probs);

    const repeated = recordActionInMemory(memory, nextAction);
    if (repeated) {
      applyBoundedReward(learning, nextAction, 'excessive_repetition');
    }

    ctrl.currentAction = nextAction;
    ctrl.decisionTimer = 1.6 + Math.random() * 1.8;
    ctrl.pointingAtContact = false;

    // After sufficient positive interaction, occasionally guide & point toward the Contact button
    if (
      memory.trust >= 0.62 &&
      ctrl.pointContactCooldown <= 0 &&
      (nextAction === 0 || nextAction === 4)
    ) {
      ctrl.pointingAtContact = true;
      ctrl.pointContactCooldown = 22;
      ctrl.decisionTimer = 3.2;
    }

    // Natural wake-up stretch before resuming movement
    if (body.posture === 'sleep' && nextAction !== 5) {
      body.posture = 'stretch';
      body.postureTimer = 0;
      ctrl.decisionTimer = 1.1;
      return;
    }

    // Trigger action-specific behaviours
    if (nextAction === 0 && env.surfaces.length > 1 && Math.random() < 0.45) {
      // Active site-wide roaming: pick a novel surface or one near the current viewport
      const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
      const viewMidY = scrollY + env.viewportHeight * 0.55;
      const offscreen = Math.abs(body.y - viewMidY) > env.viewportHeight * 0.65;
      const candidates = env.surfaces.filter((s) => {
        if (s.id === body.surfaceId) return false;
        if (offscreen) {
          return Math.abs(s.y - viewMidY) < env.viewportHeight * 0.5;
        }
        return true;
      });
      const pool = candidates.length > 0 ? candidates : env.surfaces;
      const goal = pool[Math.floor(Math.random() * pool.length)];
      const hop = goal
        ? findNextHopToward(body.surfaceId, goal, env.surfaces, graph, body.x, body.y)
        : null;
      if (hop) {
        body.posture = 'crouch';
        body.postureTimer = 0;
        body.jumpPhase = 'anticipate';
        body.jumpTargetX = hop.edge.landX;
        body.jumpTargetY = hop.surface.y;
        body.jumpTargetSurfaceId = hop.surface.id;
      }
    } else if (nextAction === 3 && jumpCandidate) {
      body.posture = 'crouch';
      body.postureTimer = 0;
      body.jumpPhase = 'anticipate';
      body.jumpTargetX = jumpCandidate.edge.landX;
      body.jumpTargetY = jumpCandidate.surface.y;
      body.jumpTargetSurfaceId = jumpCandidate.surface.id;
    } else if (nextAction === 1 && nearestToy) {
      if (Math.hypot(nearestToy.x - body.x, nearestToy.y - body.y) < 120) {
        detachToy(nearestToy, body.facing * 145, -240);
        applyBoundedReward(learning, 1, 'toy_capture');
      }
    } else if (nextAction === 5) {
      applyBoundedReward(learning, 5, 'balance_or_rest');
      if (memory.energy < 0.48 || Math.random() < 0.35) body.posture = 'sleep';
      else if (Math.random() < 0.45) body.posture = 'loaf';
      else if (Math.random() < 0.5) body.posture = 'groom';
      else body.posture = 'sit';
    } else if (nextAction === 4 && cursorProx > 0.4) {
      applyBoundedReward(learning, 4, 'positive_interaction');
    }

    ctrl.saveCounter++;
    if (ctrl.saveCounter % 5 === 0) {
      saveLearningState(learning);
      saveMemory(memory);
    }
  }

  // Execute current action locomotion
  if (body.posture === 'stretch' && body.postureTimer < 0.95) {
    ctrl.desiredVx = 0;
    return;
  }

  if (body.jumpPhase === 'anticipate') {
    ctrl.desiredVx = 0;
    if (body.postureTimer >= 0.22) {
      launchJump(body, body.jumpTargetX, body.jumpTargetY, body.jumpTargetSurfaceId);
    }
    return;
  }

  if (body.jumpPhase === 'recover') {
    ctrl.desiredVx = 0;
    if (body.postureTimer >= 0.24) {
      body.jumpPhase = 'none';
      body.posture = 'idle';
      applyBoundedReward(learning, 3, 'jump_success');
    }
    return;
  }

  if (!body.grounded) return;

  if (ctrl.pointingAtContact && typeof document !== 'undefined') {
    const contactEl =
      document.querySelector<HTMLElement>('#contact .btn-dark') ||
      document.querySelector<HTMLElement>('header a[href="/#contact"]');
    if (contactEl) {
      const rect = contactEl.getBoundingClientRect();
      const targetX = Math.max(36, rect.left - 28);
      const dx = targetX - body.x;
      if (Math.abs(dx) > 28) {
        ctrl.desiredVx = Math.sign(dx) * 92;
        body.posture = 'run';
      } else {
        ctrl.desiredVx = 0;
        body.facing = 1;
        body.posture = 'sit';
        if (ctrl.carryingCursor) {
          ctrl.carryingCursor = false;
          document.body.style.cursor = '';
        }
      }
      return;
    }
  }

  switch (ctrl.currentAction) {
    case 0: {
      // Explore
      const current = body.surfaceId ? env.surfaceMap.get(body.surfaceId) : null;
      if (current) {
        if (body.x < current.left + 32) body.facing = 1;
        else if (body.x > current.right - 32) body.facing = -1;
      }
      ctrl.desiredVx = body.facing * 52;
      body.posture = 'walk';
      break;
    }
    case 1: {
      // Steal / swat / chase toy
      const toy = findNearestToy(toys, body.x, body.y);
      if (toy) {
        const dx = toy.x - body.x;
        const dy = toy.y - body.y;
        if (Math.abs(dx) > 22) {
          ctrl.desiredVx = Math.sign(dx) * 96;
          body.posture = 'run';
        } else if (Math.abs(dy) < 110) {
          ctrl.desiredVx = 0;
          if (toy.state === 'docked') {
            detachToy(toy, body.facing * 150, -250);
          } else if (toy.state === 'free') {
            // Swat bouncing toy again
            toy.vx = body.facing * (120 + Math.random() * 80);
            toy.vy = -(190 + Math.random() * 90);
            toy.playTimer = Math.max(toy.playTimer, 5.0);
          }
          body.posture = 'crouch';
        } else {
          ctrl.desiredVx = body.facing * 45;
          body.posture = 'walk';
        }
      } else {
        ctrl.desiredVx = body.facing * 40;
        body.posture = 'walk';
      }
      break;
    }
    case 2: {
      // Chase cursor
      const dx = cursor.x - body.x;
      if (Math.abs(dx) > 48) {
        ctrl.desiredVx = Math.sign(dx) * 92;
        body.posture = 'run';
      } else {
        ctrl.desiredVx = 0;
        body.posture = 'crouch';
      }
      break;
    }
    case 4: {
      // Seek affection
      const dx = cursor.x - body.x;
      if (Math.abs(dx) > 36) {
        ctrl.desiredVx = Math.sign(dx) * 44;
        body.posture = 'walk';
      } else {
        ctrl.desiredVx = 0;
        body.posture = 'sit';
      }
      break;
    }
    case 5: {
      // Rest
      ctrl.desiredVx = 0;
      if (
        body.posture !== 'sleep' &&
        body.posture !== 'loaf' &&
        body.posture !== 'sit' &&
        body.posture !== 'groom'
      ) {
        body.posture = memory.energy < 0.35 ? 'sleep' : 'loaf';
      }
      break;
    }
    case 6: {
      // Retreat
      const away = body.x >= cursor.x ? 1 : -1;
      ctrl.desiredVx = away * 105;
      body.posture = 'run';
      break;
    }
    case 7: {
      // Balance away from edge
      const current = body.surfaceId ? env.surfaceMap.get(body.surfaceId) : null;
      if (current) {
        const midX = (current.left + current.right) / 2;
        ctrl.desiredVx = Math.sign(midX - body.x) * 34;
        body.posture = Math.abs(ctrl.desiredVx) > 4 ? 'walk' : 'idle';
      } else {
        ctrl.desiredVx = 0;
        body.posture = 'idle';
      }
      break;
    }
    default: {
      ctrl.desiredVx = 0;
      body.posture = 'idle';
    }
  }
}

function findNearestToy(toys: ToyEntity[], x: number, y: number): ToyEntity | null {
  let best: ToyEntity | null = null;
  let bestDist = Infinity;
  for (let i = 0; i < toys.length; i++) {
    const t = toys[i];
    if (t.state === 'returning') continue;
    const d = Math.hypot(t.x - x, t.y - y);
    if (d < bestDist) {
      bestDist = d;
      best = t;
    }
  }
  return best;
}
