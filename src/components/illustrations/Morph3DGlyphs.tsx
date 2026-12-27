'use client';

import { useEffect, useRef, useState } from 'react';
import portraitData from '../../lib/portraitData.json';
import morphBitmaps from '../../lib/morphBitmaps.json';
import styles from './Morph3DGlyphs.module.css';

interface Point3D {
  x: number; // normalized [-0.5, 0.5]
  y: number; // normalized [-0.5, 0.5]
  z: number; // depth [-0.25, 0.25]
  alpha: number;
  lime: boolean;
  glyph: '0' | '1';
}

const POINT_COUNT = 1800;
const PHASES = ['Developer', 'Practice', 'Product'] as const;

function resamplePoints(src: Point3D[]): Point3D[] {
  if (src.length === 0) return [];
  const out: Point3D[] = [];
  for (let i = 0; i < POINT_COUNT; i++) {
    const p = src[Math.floor((i / POINT_COUNT) * src.length)];
    out.push({ ...p });
  }
  return out;
}

function parseBitmapPoints(enc: string, grid: number): Point3D[] {
  const raw: Point3D[] = [];

  for (let gy = 0; gy < grid; gy++) {
    for (let gx = 0; gx < grid; gx++) {
      const ch = enc.charCodeAt(gy * grid + gx);
      if (ch === 46) continue;
      const lime = ch >= 65 && ch <= 79;
      const level = lime ? ch - 64 : ch - 96;
      if (level <= 1) continue;

      const nx = (gx + 0.5) / grid - 0.5;
      const ny = (gy + 0.5) / grid - 0.5;
      const alpha = level / 15;
      const radial = Math.max(0, 1 - Math.hypot(nx * 1.35, (ny + 0.08) * 1.25));
      const nz = alpha * 0.16 + radial * 0.14 - 0.08;
      const seed = (gx * 73856093) ^ (gy * 19349663);

      raw.push({
        x: nx,
        y: ny,
        z: nz,
        alpha,
        lime,
        glyph: (seed & 1) === 0 ? '0' : '1',
      });
    }
  }
  return resamplePoints(raw);
}

function buildFormationPoints(portrait: Point3D[]): Point3D[] {
  return portrait.map((p, i) => {
    const theta = (i * 2.39996) % (Math.PI * 2); // golden angle
    const phi = ((i * 71) % 100) / 100 * Math.PI - Math.PI / 2;
    const r = 0.42 + ((i * 19) % 24) / 100;
    return {
      x: Math.cos(theta) * Math.cos(phi) * r,
      y: Math.sin(theta) * Math.cos(phi) * r,
      z: Math.sin(phi) * 0.28,
      alpha: p.alpha * 0.85,
      lime: p.lime,
      glyph: p.glyph,
    };
  });
}

let cachedStages: Point3D[][] | null = null;
function getStages(): Point3D[][] {
  if (!cachedStages) {
    const developer = parseBitmapPoints(portraitData.front, portraitData.grid);
    const practice = parseBitmapPoints(morphBitmaps.company, morphBitmaps.grid);
    const product = parseBitmapPoints(morphBitmaps.product, morphBitmaps.grid);
    cachedStages = [developer, practice, product, developer];
  }
  return cachedStages;
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function Morph3DGlyphs() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const phaseBarRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const targetProgressRef = useRef(0);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const stages = getStages();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isVisible = true;
    let rafId = 0;
    let smoothProgress = 0;
    targetProgressRef.current = 0;
    let lastScrollTime = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let lastNow = performance.now();

    const updateScrollTarget = () => {
      const section = wrapper.closest('section') || wrapper;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const totalTravel = vh + rect.height;
      const raw = (vh - rect.top) / Math.max(1, totalTravel);
      targetProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(220, Math.floor(rect.width));
      const h = Math.max(180, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const time = now / 1000;

      if (reducedMotion.matches) {
        smoothProgress = 0;
      } else {
        smoothPX += (pointerX - smoothPX) * Math.min(1, dt * 4);
        smoothPY += (pointerY - smoothPY) * Math.min(1, dt * 4);

        const idleSec = (now - lastScrollTime) / 1000;
        if (idleSec > 1.2) {
          targetProgressRef.current = (targetProgressRef.current + dt * 0.055) % 1;
        }
        let diff = targetProgressRef.current - smoothProgress;
        if (diff < -0.5) diff += 1;
        if (diff > 0.5) diff -= 1;
        smoothProgress = (smoothProgress + diff * Math.min(1, dt * 6) + 1) % 1;
      }

      const scaled = smoothProgress * 3;
      const segIndex = Math.min(2, Math.floor(scaled));
      const localT = scaled - segIndex;
      const rawMorph = localT < 0.30 ? 0 : (localT - 0.30) / 0.70;

      const activeDisplay = Math.round(scaled) % 3;
      setPhaseIdx((prev) => (prev !== activeDisplay ? activeDisplay : prev));

      const fromSet = stages[segIndex];
      const toSet = stages[segIndex + 1];

      const rect = wrapper.getBoundingClientRect();
      const w = Math.max(220, Math.floor(rect.width));
      const h = Math.max(180, Math.floor(rect.height));
      const size = Math.min(w, h);
      const baseFontSize = Math.max(5, Math.round(size * 0.0125));

      const yawBase = reducedMotion.matches ? 0 : Math.sin(time * 0.7) * 0.55 + smoothPX * 0.28;
      const pitchBase = reducedMotion.matches ? 0 : Math.cos(time * 0.5) * 0.22 - smoothPY * 0.18;
      const focal = 2.2;

      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < POINT_COUNT; i++) {
        const a = fromSet[i];
        const b = toSet[i];
        if (!a || !b) continue;

        const stagger = ((i * 13) % 100) / 100 * 0.24;
        const localP = Math.max(
          0,
          Math.min(1, (rawMorph - stagger * 0.5) / (1 - stagger * 0.5))
        );
        const t = easeInOutCubic(localP);
        // 3D envelope: 0 when settled in a 2D state (t=0 or t=1), 1 at transition peak
        const env3d = Math.sin(Math.PI * t);

        const nx = a.x + (b.x - a.x) * t;
        const ny = a.y + (b.y - a.y) * t;
        const swirlZ = Math.sin(i * 0.37 + t * Math.PI) * 0.22;
        const nz = (a.z + (b.z - a.z) * t + swirlZ) * env3d;

        const yaw = yawBase * env3d;
        const pitch = pitchBase * env3d;
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const cosP = Math.cos(pitch);
        const sinP = Math.sin(pitch);

        // 3D rotation & perspective projection (collapses to exact 2D when env3d === 0)
        const rx = nx * cosY - nz * sinY;
        const rz1 = nx * sinY + nz * cosY;
        const ry = ny * cosP - rz1 * sinP;
        const rz = ny * sinP + rz1 * cosP;

        const persp = focal / (focal - rz);
        const fill = 1.24;
        const sx = w * 0.5 + rx * persp * fill * size;
        const sy = h * 0.5 + ry * persp * fill * size;

        const fs = Math.max(5, Math.round(baseFontSize * 1.15 * persp));
        ctx.font = `600 ${fs}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

        const alpha = Math.min(1, (a.alpha + (b.alpha - a.alpha) * t) * persp);
        const isLime = t < 0.5 ? a.lime : b.lime;
        ctx.fillStyle = isLime
          ? `rgba(200, 243, 107, ${alpha.toFixed(2)})`
          : `rgba(255, 255, 255, ${alpha.toFixed(2)})`;

        ctx.fillText(t < 0.5 ? a.glyph : b.glyph, sx, sy);
      }
    };

    const loop = (now: number) => {
      drawFrame(now);
      if (!reducedMotion.matches && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onScroll = () => {
      lastScrollTime = performance.now();
      updateScrollTarget();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !reducedMotion.matches && !rafId) {
          lastNow = performance.now();
          rafId = requestAnimationFrame(loop);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );

    resize();
    updateScrollTarget();
    smoothProgress = targetProgressRef.current;
    loop(performance.now());
    observer.observe(wrapper);

    const resizeObs = new ResizeObserver(() => {
      resize();
      drawFrame(performance.now());
    });
    resizeObs.observe(wrapper);
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  useEffect(() => {
    const activeEl = itemRefs.current[phaseIdx];
    const barEl = phaseBarRef.current;
    if (!activeEl || !barEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
    });
  }, [phaseIdx]);

  return (
    <div>
      <div ref={wrapperRef} className={styles.wrapper}>
        <div className={styles.shimmer} aria-hidden="true" />
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          role="img"
          aria-label="3D binary glyph animation made of 0 and 1 characters morphing continuously from Formation into Harshit Dwivedi's portrait, a Company structure, a Software Product interface, and Continuity"
        />
      </div>
      <div ref={phaseBarRef} className={styles.phaseBar} aria-live="polite">
        <span
          className={styles.phaseIndicator}
          style={{
            width: `${indicator.width}px`,
            transform: `translateX(${indicator.left}px)`,
          }}
          aria-hidden="true"
        />
        {PHASES.map((label, idx) => (
          <button
            key={label}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            className={`${styles.phaseItem} ${phaseIdx === idx ? styles.phaseActive : ''}`}
            onClick={() => {
              targetProgressRef.current = idx / 3;
              setPhaseIdx(idx);
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
