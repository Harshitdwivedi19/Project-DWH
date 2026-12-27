import type { CursorState } from './types';

export function createCursorState(): CursorState {
  return {
    x: -9999,
    y: -9999,
    clientY: -9999,
    speed: 0,
    vx: 0,
    vy: 0,
    isInside: false,
    stillTime: 0,
    gentleStreak: 0,
    lastMoveTime: 0,
  };
}

export function updateCursorOnMove(
  cursor: CursorState,
  clientX: number,
  clientY: number
): void {
  const now = performance.now();
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const docY = clientY + scrollY;
  const dt = Math.max(0.008, (now - (cursor.lastMoveTime || now - 16)) / 1000);

  if (cursor.isInside) {
    const vx = (clientX - cursor.x) / dt;
    const vy = (docY - cursor.y) / dt;
    const rawSpeed = Math.hypot(vx, vy) / 1400; // ~1400 px/s -> 1.0
    cursor.vx = vx;
    cursor.vy = vy;
    cursor.speed = Math.max(0, Math.min(1, cursor.speed * 0.4 + rawSpeed * 0.6));

    if (cursor.speed > 0.04 && cursor.speed < 0.35) {
      cursor.gentleStreak = Math.min(10, cursor.gentleStreak + dt * 1.8);
    } else if (cursor.speed >= 0.72) {
      cursor.gentleStreak = Math.max(0, cursor.gentleStreak - dt * 4);
    }
  }

  cursor.x = clientX;
  cursor.y = docY;
  cursor.clientY = clientY;
  cursor.isInside = true;
  cursor.stillTime = 0;
  cursor.lastMoveTime = now;
}

export function tickCursorState(cursor: CursorState, dt: number): void {
  if (!cursor.isInside) return;
  const elapsed = (performance.now() - cursor.lastMoveTime) / 1000;
  if (elapsed > 0.08) {
    cursor.speed = Math.max(0, cursor.speed - dt * 2.2);
    cursor.stillTime += dt;
  }
}

export function computeCursorProximity(
  cursor: CursorState,
  catX: number,
  catY: number
): number {
  if (!cursor.isInside) return 0;
  const dist = Math.hypot(cursor.x - catX, cursor.y - catY);
  return Math.max(0, Math.min(1, 1 - dist / 420));
}
