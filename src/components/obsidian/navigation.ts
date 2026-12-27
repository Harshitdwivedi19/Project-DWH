import type { NavEdge, Surface } from './types';

export const MAX_JUMP_HEIGHT = 340;
export const MAX_DROP_HEIGHT = 520;
export const MAX_JUMP_GAP_X = 380;

export function buildNavigationGraph(surfaces: Surface[]): Map<string, NavEdge[]> {
  const graph = new Map<string, NavEdge[]>();
  for (const s of surfaces) {
    graph.set(s.id, []);
  }

  for (let i = 0; i < surfaces.length; i++) {
    const a = surfaces[i];
    const edges = graph.get(a.id)!;

    for (let j = 0; j < surfaces.length; j++) {
      if (i === j) continue;
      const b = surfaces[j];
      const dy = b.y - a.y; // positive = b is lower (drop), negative = b is higher (jump up)

      if (dy < -MAX_JUMP_HEIGHT || dy > MAX_DROP_HEIGHT) continue;

      // Compute horizontal gap between intervals [a.left, a.right] and [b.left, b.right]
      const overlapLeft = Math.max(a.left, b.left);
      const overlapRight = Math.min(a.right, b.right);
      let takeoffX: number;
      let landX: number;
      let gapX = 0;

      if (overlapRight >= overlapLeft + 24) {
        const mid = (overlapLeft + overlapRight) / 2;
        takeoffX = mid;
        landX = mid;
      } else if (a.right < b.left) {
        gapX = b.left - a.right;
        takeoffX = Math.max(a.left + 12, a.right - 16);
        landX = Math.min(b.right - 12, b.left + 20);
      } else {
        gapX = a.left - b.right;
        takeoffX = Math.min(a.right - 12, a.left + 16);
        landX = Math.max(b.left + 12, b.right - 20);
      }

      if (gapX > MAX_JUMP_GAP_X) continue;

      const isWalk = Math.abs(dy) <= 10 && gapX <= 12;
      const cost = Math.hypot(landX - takeoffX, dy) + (isWalk ? 0 : 40);

      edges.push({
        toId: b.id,
        type: isWalk ? 'walk' : 'jump',
        takeoffX,
        landX,
        cost,
      });
    }
  }

  return graph;
}

export function findJumpTarget(
  currentSurfaceId: string | null,
  surfaces: Surface[],
  graph: Map<string, NavEdge[]>,
  preferredDir: 1 | -1,
  currentX: number,
  currentY: number
): { surface: Surface; edge: NavEdge } | null {
  if (currentSurfaceId && graph.has(currentSurfaceId)) {
    const edges = graph.get(currentSurfaceId)!;
    const jumpEdges = edges.filter((e) => e.type === 'jump');
    if (jumpEdges.length > 0) {
      // Prefer surfaces in view and slightly in preferredDir
      const scored = jumpEdges
        .map((edge) => {
          const target = surfaces.find((s) => s.id === edge.toId);
          if (!target) return null;
          const dirBonus = Math.sign(edge.landX - currentX) === preferredDir ? -30 : 0;
          const score = edge.cost + dirBonus + Math.random() * 60;
          return { surface: target, edge, score };
        })
        .filter((x): x is { surface: Surface; edge: NavEdge; score: number } => x !== null)
        .sort((a, b) => a.score - b.score);

      if (scored.length > 0) {
        return { surface: scored[0].surface, edge: scored[0].edge };
      }
    }
  }

  // Fallback: find nearest reachable surface vertically within jump range
  const candidates = surfaces.filter((s) => {
    const dy = s.y - currentY;
    return Math.abs(dy) > 24 && dy >= -MAX_JUMP_HEIGHT && dy <= MAX_DROP_HEIGHT;
  });
  if (candidates.length === 0) return null;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  const landX = Math.max(pick.left + 20, Math.min(pick.right - 20, currentX));
  return {
    surface: pick,
    edge: {
      toId: pick.id,
      type: 'jump',
      takeoffX: currentX,
      landX,
      cost: Math.hypot(landX - currentX, pick.y - currentY),
    },
  };
}

/**
 * Finds the next hop along the navigation graph toward a goal surface anywhere on the site
 * (e.g. a novel surface or a surface in the user's current viewport).
 */
export function findNextHopToward(
  currentSurfaceId: string | null,
  goalSurface: Surface,
  surfaces: Surface[],
  graph: Map<string, NavEdge[]>,
  currentX: number,
  currentY: number
): { surface: Surface; edge: NavEdge } | null {
  if (!currentSurfaceId || !graph.has(currentSurfaceId)) {
    return findJumpTarget(currentSurfaceId, surfaces, graph, 1, currentX, currentY);
  }
  if (currentSurfaceId === goalSurface.id) return null;

  // BFS for shortest surface path
  const queue: string[] = [currentSurfaceId];
  const parent = new Map<string, { prev: string; edge: NavEdge }>();
  const visited = new Set<string>([currentSurfaceId]);

  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur === goalSurface.id) break;
    const edges = graph.get(cur) || [];
    for (const edge of edges) {
      if (!visited.has(edge.toId)) {
        visited.add(edge.toId);
        parent.set(edge.toId, { prev: cur, edge });
        queue.push(edge.toId);
      }
    }
  }

  if (!parent.has(goalSurface.id)) {
    return findJumpTarget(currentSurfaceId, surfaces, graph, 1, currentX, currentY);
  }

  let stepId = goalSurface.id;
  while (parent.get(stepId) && parent.get(stepId)!.prev !== currentSurfaceId) {
    stepId = parent.get(stepId)!.prev;
  }
  const firstHop = parent.get(stepId);
  if (!firstHop) return null;
  const targetSurface = surfaces.find((s) => s.id === firstHop.edge.toId);
  if (!targetSurface) return null;
  return { surface: targetSurface, edge: firstHop.edge };
}
