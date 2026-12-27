import type { Surface, ToyEntity } from './types';

export function discoverToys(): ToyEntity[] {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const elements = document.querySelectorAll<HTMLElement | SVGElement>('[data-obsidian-toy]');
  const toys: ToyEntity[] = [];

  elements.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const kind = el.getAttribute('data-obsidian-toy') || 'token';
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + scrollY + rect.height / 2;

    toys.push({
      id: `toy-${kind}-${idx}`,
      kind,
      element: el,
      originX: cx,
      originY: cy,
      x: cx,
      y: cy,
      vx: 0,
      vy: 0,
      radius: Math.max(6, Math.min(11, Math.max(rect.width, rect.height) / 2)),
      rotation: 0,
      state: 'docked',
      playTimer: 0,
    });
  });

  return toys;
}

export function refreshToyOrigins(toys: ToyEntity[]): void {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  for (const toy of toys) {
    const rect = toy.element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    toy.originX = rect.left + rect.width / 2;
    toy.originY = rect.top + scrollY + rect.height / 2;
    if (toy.state === 'docked') {
      toy.x = toy.originX;
      toy.y = toy.originY;
    }
  }
}

export function detachToy(toy: ToyEntity, impulseVx: number, impulseVy: number): void {
  if (toy.state === 'free' || toy.state === 'carried') return;
  toy.state = 'free';
  toy.playTimer = 7.5;
  toy.x = toy.originX;
  toy.y = toy.originY;
  toy.vx = impulseVx;
  toy.vy = impulseVy;
  // Hide original decorative element without changing layout geometry
  toy.element.style.opacity = '0';
  toy.element.style.transition = 'opacity 180ms ease';
}

export function restoreToy(toy: ToyEntity): void {
  toy.state = 'docked';
  toy.x = toy.originX;
  toy.y = toy.originY;
  toy.vx = 0;
  toy.vy = 0;
  toy.rotation = 0;
  toy.element.style.opacity = '';
}

export function restoreAllToys(toys: ToyEntity[]): void {
  for (const toy of toys) {
    restoreToy(toy);
  }
}

export function tickToys(
  toys: ToyEntity[],
  surfaces: Surface[],
  catX: number,
  catY: number,
  catFacing: 1 | -1,
  dt: number,
  viewportWidth: number
): void {
  for (const toy of toys) {
    if (toy.state === 'docked') continue;

    if (toy.state === 'carried') {
      toy.x = catX + catFacing * 24;
      toy.y = catY - 22;
      toy.playTimer -= dt;
      if (toy.playTimer <= 0) {
        toy.state = 'free';
        toy.vx = catFacing * 90;
        toy.vy = -120;
        toy.playTimer = 3.5;
      }
      continue;
    }

    if (toy.state === 'returning') {
      toy.x += (toy.originX - toy.x) * Math.min(1, dt * 6);
      toy.y += (toy.originY - toy.y) * Math.min(1, dt * 6);
      if (Math.hypot(toy.originX - toy.x, toy.originY - toy.y) < 4) {
        restoreToy(toy);
      }
      continue;
    }

    // Free lightweight physics
    toy.playTimer -= dt;
    toy.vy += 980 * dt;
    const prevY = toy.y;
    toy.x += toy.vx * dt;
    toy.y += toy.vy * dt;
    toy.rotation += toy.vx * 0.02 * dt;

    // Bounce off viewport edges
    if (toy.x < 16) {
      toy.x = 16;
      toy.vx = Math.abs(toy.vx) * 0.72;
    } else if (toy.x > viewportWidth - 16) {
      toy.x = viewportWidth - 16;
      toy.vx = -Math.abs(toy.vx) * 0.72;
    }

    // Surface bounce & friction
    for (let i = 0; i < surfaces.length; i++) {
      const s = surfaces[i];
      if (toy.x < s.left || toy.x > s.right) continue;
      if (toy.vy > 0 && prevY + toy.radius <= s.y + 6 && toy.y + toy.radius >= s.y) {
        toy.y = s.y - toy.radius;
        toy.vy = -toy.vy * 0.56;
        toy.vx *= 0.86;
        if (Math.abs(toy.vy) < 28) toy.vy = 0;
        break;
      }
    }

    if (toy.playTimer <= 0) {
      toy.state = 'returning';
    }
  }
}
