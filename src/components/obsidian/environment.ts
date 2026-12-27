import type { Surface } from './types';

export interface ExclusionRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface EnvironmentSnapshot {
  surfaces: Surface[];
  surfaceMap: Map<string, Surface>;
  exclusions: ExclusionRect[];
  docWidth: number;
  docHeight: number;
  viewportWidth: number;
  viewportHeight: number;
}

export function discoverEnvironment(): EnvironmentSnapshot {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const docHeight = Math.max(document.documentElement.scrollHeight, vh);
  const docWidth = vw;

  const surfaces: Surface[] = [];
  const seen = new Set<string>();

  const addSurface = (
    id: string,
    kind: Surface['kind'],
    left: number,
    right: number,
    y: number,
    height: number
  ) => {
    const clampedLeft = Math.max(12, left);
    const clampedRight = Math.min(vw - 12, right);
    const width = clampedRight - clampedLeft;
    if (width < 44 || y < 28 || y > docHeight - 10) return;
    const key = `${kind}:${Math.round(clampedLeft)}:${Math.round(y)}:${Math.round(width)}`;
    if (seen.has(key)) return;
    seen.add(key);
    surfaces.push({
      id,
      kind,
      left: clampedLeft,
      right: clampedRight,
      y,
      width,
      height,
      isEdgeRisky: width < 140,
    });
  };

  // Document floor (always reachable safe baseline)
  addSurface('doc-floor', 'floor', 12, vw - 12, docHeight - 8, 8);

  // Eligible DOM surfaces across the entire document
  const candidates = document.querySelectorAll<HTMLElement>(
    '[data-obsidian-surface], h1, h2, h3, .btn-primary, .btn-dark, .btn-outline-dark, details, summary, article, canvas, footer'
  );

  let idx = 0;
  candidates.forEach((el) => {
    // Skip Obsidian's own fixed overlay canvas
    if (el.tagName.toLowerCase() === 'canvas' && getComputedStyle(el).position === 'fixed') {
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 2) return;
    const attr = el.getAttribute('data-obsidian-surface');
    const tag = el.tagName.toLowerCase();

    let kind: Surface['kind'] = 'section';
    if (attr === 'header' || tag === 'header') kind = 'header';
    else if (attr === 'footer' || tag === 'footer') kind = 'footer';
    else if (attr === 'illustration') kind = 'illustration';
    else if (attr === 'card' || tag === 'article' || tag === 'canvas') kind = 'card';
    else if (attr === 'accordion' || tag === 'details' || tag === 'summary') kind = 'accordion';
    else if (attr === 'divider') kind = 'divider';

    const docTop = rect.top + scrollY;
    if (kind === 'section') {
      // Section top boundary and bottom boundary so Obsidian can traverse tall sections
      addSurface(`sec-top-${idx++}`, 'section', 16, vw - 16, docTop, rect.height);
      if (rect.height > 260) {
        addSurface(`sec-bot-${idx++}`, 'section', 16, vw - 16, docTop + rect.height - 4, 4);
      }
    } else {
      addSurface(
        `${kind}-${idx++}`,
        kind,
        rect.left,
        rect.right,
        docTop,
        rect.height
      );
    }
  });

  // Usability exclusion zones (forms, inputs, primary nav links)
  const exclusions: ExclusionRect[] = [];
  document
    .querySelectorAll<HTMLElement>('input, textarea, select, form')
    .forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      exclusions.push({
        left: r.left - 8,
        right: r.right + 8,
        top: r.top + scrollY - 8,
        bottom: r.bottom + scrollY + 8,
      });
    });

  const surfaceMap = new Map<string, Surface>();
  for (let i = 0; i < surfaces.length; i++) {
    surfaceMap.set(surfaces[i].id, surfaces[i]);
  }

  return {
    surfaces,
    surfaceMap,
    exclusions,
    docWidth,
    docHeight,
    viewportWidth: vw,
    viewportHeight: vh,
  };
}
