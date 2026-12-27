import { resolveSurfaceLanding } from './collisions';
import type { CatPhysicsBody, Surface } from './types';

export const GRAVITY = 1350; // px/s^2
export const FIXED_DT = 1 / 60;
const TAIL_SEGMENTS = 5;
const TAIL_LEN = 7.5;

export function createPhysicsBody(startX: number, startY: number): CatPhysicsBody {
  const tailNodes = Array.from({ length: TAIL_SEGMENTS }, (_, i) => ({
    x: startX - (i + 1) * TAIL_LEN,
    y: startY - 22,
    vx: 0,
    vy: 0,
  }));

  return {
    x: startX,
    y: startY,
    prevX: startX,
    prevY: startY,
    vx: 0,
    vy: 0,
    facing: 1,
    grounded: true,
    surfaceId: null,
    posture: 'idle',
    postureTimer: 0,
    squash: 0,
    squashVel: 0,
    slipTimer: 0,
    jumpPhase: 'none',
    jumpTargetX: startX,
    jumpTargetY: startY,
    jumpTargetSurfaceId: null,
    tailNodes,
  };
}

export function launchJump(
  body: CatPhysicsBody,
  targetX: number,
  targetY: number,
  targetSurfaceId: string | null
): void {
  const dx = targetX - body.x;
  const dy = targetY - body.y;
  // Choose flight time proportional to distance and height
  const flightTime = Math.max(0.38, Math.min(0.75, Math.hypot(dx, dy) / 420));
  body.vx = dx / flightTime;
  body.vy = (dy - 0.5 * GRAVITY * flightTime * flightTime) / flightTime;
  body.facing = dx >= 0 ? 1 : -1;
  body.grounded = false;
  body.surfaceId = null;
  body.jumpPhase = 'airborne';
  body.posture = 'airborne';
  body.squash = -0.18; // stretch on takeoff
  body.jumpTargetX = targetX;
  body.jumpTargetY = targetY;
  body.jumpTargetSurfaceId = targetSurfaceId;
}

export function applyExternalImpulse(
  body: CatPhysicsBody,
  impulseVx: number,
  impulseVy: number
): void {
  body.vx = Math.max(-360, Math.min(360, body.vx + impulseVx));
  if (impulseVy < -20) {
    body.vy = Math.max(-520, body.vy + impulseVy);
    body.grounded = false;
    body.surfaceId = null;
    body.squash = -0.14;
    body.posture = 'airborne';
  } else {
    body.squash = Math.min(0.2, body.squash + 0.12);
  }
}

export function stepPhysics(
  body: CatPhysicsBody,
  surfaces: Surface[],
  desiredVx: number,
  viewportWidth: number,
  docHeight: number,
  dt: number = FIXED_DT
): { landed: boolean; impactSpeed: number; slipped: boolean } {
  body.prevX = body.x;
  body.prevY = body.y;
  body.postureTimer += dt;

  // Spring-damper for squash & stretch
  const springK = 140;
  const damp = 14;
  body.squashVel += (-springK * body.squash - damp * body.squashVel) * dt;
  body.squash += body.squashVel * dt;

  let landed = false;
  let impactSpeed = 0;
  let slipped = false;

  if (body.grounded) {
    // Grounded friction & acceleration (no abrupt reversals)
    const accel = Math.abs(desiredVx) > 1 ? 8.5 : 11.0;
    body.vx += (desiredVx - body.vx) * Math.min(1, dt * accel);
    body.x += body.vx * dt;

    if (Math.abs(body.vx) > 6) {
      body.facing = body.vx >= 0 ? 1 : -1;
    }

    // Verify still supported by current surface
    const current = body.surfaceId
      ? surfaces.find((s) => s.id === body.surfaceId)
      : null;

    if (!current || body.x < current.left + 4 || body.x > current.right - 4) {
      // Stepped off an edge -> slight slip / fall
      body.grounded = false;
      body.surfaceId = null;
      body.slipTimer = 0.25;
      slipped = true;
    } else {
      body.y = current.y;
    }
  } else {
    // Airborne ballistic motion (never reverse direction abruptly in midair)
    body.vy += GRAVITY * dt;
    body.x += body.vx * dt;
    body.y += body.vy * dt;

    const hit = resolveSurfaceLanding(body, surfaces);
    if (hit.landed) {
      landed = true;
      impactSpeed = hit.impactSpeed;
      body.squash = Math.min(0.24, hit.impactSpeed / 1600);
      body.vx *= 0.45;
      if (body.jumpPhase === 'airborne') {
        body.jumpPhase = 'recover';
        body.posture = 'land';
        body.postureTimer = 0;
      }
    }
  }

  // Clamp within viewport horizontal bounds
  const margin = 24;
  if (body.x < margin) {
    body.x = margin;
    body.vx = Math.abs(body.vx) * 0.4;
    body.facing = 1;
  } else if (body.x > viewportWidth - margin) {
    body.x = viewportWidth - margin;
    body.vx = -Math.abs(body.vx) * 0.4;
    body.facing = -1;
  }

  // Safety floor clamp
  if (body.y > docHeight - 6) {
    body.y = docHeight - 6;
    body.vy = 0;
    body.grounded = true;
  }

  // Tail spring chain dynamics
  const anchorX = body.x - body.facing * 20;
  const anchorY = body.y - 20 + body.squash * 10;
  let prevNodeX = anchorX;
  let prevNodeY = anchorY;
  const time = performance.now() / 1000;

  for (let i = 0; i < body.tailNodes.length; i++) {
    const node = body.tailNodes[i];
    const sway =
      Math.sin(time * (body.posture === 'sleep' ? 1.1 : 2.6) + i * 0.65) *
      (body.posture === 'loaf' ? 2 : 5);
    const targetX = prevNodeX - body.facing * (TAIL_LEN * 0.85) + sway * 0.35;
    const targetY =
      prevNodeY -
      (body.posture === 'run' || body.posture === 'walk' ? 7 : 3) +
      sway * 0.25;

    node.vx += (targetX - node.x) * 42 * dt;
    node.vy += (targetY - node.y) * 42 * dt;
    node.vx *= 0.82;
    node.vy *= 0.82;
    node.x += node.vx * dt;
    node.y += node.vy * dt;

    // Enforce segment length constraint
    const dx = node.x - prevNodeX;
    const dy = node.y - prevNodeY;
    const dist = Math.hypot(dx, dy) || 1;
    if (dist > TAIL_LEN) {
      node.x = prevNodeX + (dx / dist) * TAIL_LEN;
      node.y = prevNodeY + (dy / dist) * TAIL_LEN;
    }
    prevNodeX = node.x;
    prevNodeY = node.y;
  }

  return { landed, impactSpeed, slipped };
}
