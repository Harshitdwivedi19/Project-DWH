import type { ExclusionRect } from './environment';
import type { CatPhysicsBody, Surface } from './types';

export interface LandingResult {
  landed: boolean;
  surface: Surface | null;
  impactSpeed: number;
}

export function resolveSurfaceLanding(
  body: CatPhysicsBody,
  surfaces: Surface[]
): LandingResult {
  if (body.vy < 0) {
    return { landed: false, surface: null, impactSpeed: 0 };
  }

  let best: Surface | null = null;
  let bestY = Infinity;

  for (let i = 0; i < surfaces.length; i++) {
    const s = surfaces[i];
    if (body.x < s.left + 6 || body.x > s.right - 6) continue;
    // Swept vertical check from prevY to y
    if (body.prevY <= s.y + 6 && body.y >= s.y - 2) {
      if (s.y < bestY) {
        bestY = s.y;
        best = s;
      }
    }
  }

  if (best) {
    const impactSpeed = body.vy;
    body.y = best.y;
    body.vy = 0;
    body.grounded = true;
    body.surfaceId = best.id;
    return { landed: true, surface: best, impactSpeed };
  }

  return { landed: false, surface: null, impactSpeed: 0 };
}

export function checkEdgeRisk(body: CatPhysicsBody, surfaces: Surface[]): number {
  if (!body.grounded || !body.surfaceId) return 0;
  const s = surfaces.find((item) => item.id === body.surfaceId);
  if (!s) return 0;
  const distLeft = body.x - s.left;
  const distRight = s.right - body.x;
  const minDist = Math.min(distLeft, distRight);
  if (minDist >= 48) return 0;
  return Math.max(0, Math.min(1, 1 - minDist / 48));
}

export function computeCollisionRisk(
  body: CatPhysicsBody,
  exclusions: ExclusionRect[],
  vw: number
): number {
  let risk = 0;
  if (body.x < 36 || body.x > vw - 36) {
    risk = Math.max(risk, 0.7);
  }
  for (let i = 0; i < exclusions.length; i++) {
    const ex = exclusions[i];
    if (
      body.x >= ex.left - 24 &&
      body.x <= ex.right + 24 &&
      body.y >= ex.top - 24 &&
      body.y <= ex.bottom + 24
    ) {
      risk = Math.max(risk, 0.85);
    }
  }
  return risk;
}
