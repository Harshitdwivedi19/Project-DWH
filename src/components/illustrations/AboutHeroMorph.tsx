'use client';

import { useEffect, useRef } from 'react';
import portraitData from '../../lib/portraitData.json';
import styles from './AboutHeroMorph.module.css';

interface RowSpan {
  gy: number;
  minX: number;
  maxX: number;
  weight: number;
  active: boolean;
}

interface LatticeCell {
  gx: number;
  gy: number;
  sAlpha: number;
  sLime: boolean;
  fAlpha: number;
  fLime: boolean;
  phase: number;
  pulseOffset: number;
  /** Subtle directional delay across the portrait so the 2D morph sweeps cleanly */
  delay: number;
}

const MORPH_DURATION_SEC = 0.62;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function buildLatticeData(grid: number) {
  const total = grid * grid;
  const sAlphaArr = new Float32Array(total);
  const sLimeArr = new Uint8Array(total);
  const fAlphaArr = new Float32Array(total);
  const fLimeArr = new Uint8Array(total);

  const buildRows = (encoded: string, flipX: boolean, alphaOut: Float32Array, limeOut: Uint8Array): RowSpan[] => {
    const rowMin = new Int16Array(grid).fill(grid);
    const rowMax = new Int16Array(grid).fill(-1);
    const rowCount = new Uint16Array(grid);
    const rowWeight = new Float32Array(grid);

    for (let i = 0; i < encoded.length; i++) {
      const ch = encoded.charCodeAt(i);
      if (ch === 46) continue;
      const isLime = ch >= 65 && ch <= 79;
      const level = isLime ? ch - 64 : ch - 96;
      if (level <= 0) continue;
      const origGx = i % grid;
      const gx = flipX ? grid - 1 - origGx : origGx;
      const gy = Math.floor(i / grid);
      const alpha = level / 15;
      const idx = gy * grid + gx;
      alphaOut[idx] = alpha;
      limeOut[idx] = isLime ? 1 : 0;

      if (gx < rowMin[gy]) rowMin[gy] = gx;
      if (gx > rowMax[gy]) rowMax[gy] = gx;
      rowCount[gy] += 1;
      rowWeight[gy] += alpha;
    }

    const rows: RowSpan[] = [];
    for (let gy = 0; gy < grid; gy++) {
      const active = rowCount[gy] >= 2 && rowMax[gy] >= rowMin[gy];
      rows.push({
        gy,
        minX: active ? rowMin[gy] : grid * 0.5,
        maxX: active ? rowMax[gy] : grid * 0.5,
        weight: active ? rowWeight[gy] / rowCount[gy] : 0.35,
        active,
      });
    }
    return rows;
  };

  const sideRows = buildRows(portraitData.side, true, sAlphaArr, sLimeArr);
  const frontRows = buildRows(portraitData.front, false, fAlphaArr, fLimeArr);

  // Only keep lattice coordinates occupied by at least one of the two portraits
  const cells: LatticeCell[] = [];
  for (let gy = 0; gy < grid; gy++) {
    for (let gx = 0; gx < grid; gx++) {
      const idx = gy * grid + gx;
      const sAlpha = sAlphaArr[idx];
      const fAlpha = fAlphaArr[idx];
      if (sAlpha <= 0 && fAlpha <= 0) continue;

      const seed = (gx * 73856093) ^ (gy * 19349663);
      // Gentle right-to-left wave across the face with minimal vertical tilt (pure 2D)
      const nx = gx / Math.max(1, grid - 1);
      const ny = gy / Math.max(1, grid - 1);
      const delay = clamp01((1 - nx) * 0.24 + ny * 0.08);

      cells.push({
        gx,
        gy,
        sAlpha,
        sLime: sLimeArr[idx] === 1,
        fAlpha,
        fLime: fLimeArr[idx] === 1,
        phase: (((seed >>> 2) % 1000) / 1000) * Math.PI * 2,
        pulseOffset: ((seed >>> 5) % 400) / 100,
        delay,
      });
    }
  }

  return { cells, sideRows, frontRows };
}

const LATTICE = buildLatticeData(portraitData.grid);

export default function AboutHeroMorph() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const stageEl = stageRef.current;
    const canvas = canvasRef.current;
    if (!heroEl || !stageEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grid = portraitData.grid;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let stageW = 540;
    let stageH = 480;
    let rafId = 0;
    let isVisible = true;
    let lastNow = performance.now();
    let targetPX = 0;
    let targetPY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let targetMorph = 0; // 0 = flipped side profile, 1 = front face
    let morphProgress = 0; // linear [0, 1] stepped smoothly by MORPH_DURATION_SEC

    const getMetrics = () => {
      const isNarrow = stageW < 520;
      const drawSize = isNarrow
        ? Math.max(stageH * 0.96, stageW * 0.92)
        : Math.max(stageH * 1.02, Math.min(stageW * 0.62, stageH * 1.18));
      const cellSize = drawSize / grid;
      const offsetX = (stageW - drawSize) / 2;
      const offsetY = stageH - drawSize * 0.94;
      return { drawSize, cellSize, offsetX, offsetY };
    };

    const resize = () => {
      const rect = stageEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stageW = Math.max(200, Math.floor(rect.width));
      stageH = Math.max(200, Math.floor(rect.height));
      canvas.width = Math.floor(stageW * dpr);
      canvas.height = Math.floor(stageH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (timeSec: number, animate: boolean) => {
      ctx.clearRect(0, 0, stageW, stageH);

      const { cellSize, offsetX, offsetY } = getMetrics();
      const shiftX = animate ? smoothPX * 5 : 0;
      const shiftY = animate ? smoothPY * 4 : 0;

      // Global eased progress shared by the silhouette occlusion mask
      const maskT = easeInOutCubic(morphProgress);

      // Pass 1: airtight opaque #111318 horizontal row-span silhouette mask
      // smoothly interpolated in lockstep so Harshit Dwivedi. never bleeds through.
      ctx.fillStyle = '#111318';
      ctx.beginPath();
      const rowH = cellSize * 1.18;
      for (let gy = 0; gy < grid; gy++) {
        const sr = LATTICE.sideRows[gy];
        const fr = LATTICE.frontRows[gy];
        if (!sr.active && !fr.active) continue;
        const ny = gy / Math.max(1, grid - 1);
        const rowLocal = clamp01((morphProgress - ny * 0.08) / (1 - 0.08));
        const rt = easeInOutCubic(rowLocal);
        const minX = sr.minX + (fr.minX - sr.minX) * rt;
        const maxX = sr.maxX + (fr.maxX - sr.maxX) * rt;
        const w = sr.weight + (fr.weight - sr.weight) * maskT;
        const pxShift = shiftX * (0.4 + w * 0.6);
        const pyShift = shiftY * (0.4 + w * 0.6);
        const rx = offsetX + minX * cellSize + pxShift;
        const ry = offsetY + gy * cellSize + pyShift - (rowH - cellSize) / 2;
        const rw = Math.max(0, (maxX - minX + 1) * cellSize);
        ctx.rect(rx, ry, rw, rowH);
      }
      ctx.fill();

      // Pass 2: single persistent 2D halftone dot lattice (zero pops, zero swaps, pure 2D morph)
      const cells = LATTICE.cells;
      const maxDelay = 0.32;
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const localRaw = (morphProgress - c.delay) / (1 - maxDelay);
        const t = easeInOutCubic(clamp01(localRaw));

        const alpha = c.sAlpha + (c.fAlpha - c.sAlpha) * t;
        if (alpha <= 0.015) continue;

        let driftX = 0;
        let driftY = 0;
        let radiusBoost = 1;
        let pulseLime = false;

        if (animate && alpha > 0.2) {
          const wave = Math.sin(timeSec * 0.9 + c.phase + c.pulseOffset);
          if (wave > 0.9) {
            driftX = Math.cos(timeSec * 1.2 + c.phase) * 0.45;
            driftY = Math.sin(timeSec * 1.0 + c.phase) * 0.45;
            radiusBoost = 1.14;
          }
          if (!c.sLime && !c.fLime && Math.sin(timeSec * 0.45 + c.phase * 3.1) > 0.992) {
            pulseLime = true;
          }
        }

        const x = offsetX + (c.gx + 0.5) * cellSize + driftX + shiftX * (0.4 + alpha * 0.6);
        const y = offsetY + (c.gy + 0.5) * cellSize + driftY + shiftY * (0.4 + alpha * 0.6);
        const radius = Math.max(0.4, cellSize * (0.18 + alpha * 0.35) * radiusBoost);

        // Soft fade at low alpha so newly appearing/disappearing edge dots melt in and out seamlessly
        const visibility = clamp01(alpha / 0.25);
        const a = Math.min(1, (0.3 + alpha * 0.92) * visibility);

        const sR = c.sLime ? 200 : 255;
        const sG = c.sLime ? 243 : 255;
        const sB = c.sLime ? 107 : 255;
        const fR = c.fLime ? 200 : 255;
        const fG = c.fLime ? 243 : 255;
        const fB = c.fLime ? 107 : 255;

        ctx.fillStyle = pulseLime
          ? `rgba(200, 243, 107, ${a})`
          : `rgba(${Math.round(sR + (fR - sR) * t)}, ${Math.round(sG + (fG - sG) * t)}, ${Math.round(sB + (fB - sB) * t)}, ${a})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      if (!document.hidden && isVisible) {
        smoothPX += (targetPX - smoothPX) * Math.min(1, dt * 5);
        smoothPY += (targetPY - smoothPY) * Math.min(1, dt * 5);

        if (reducedMotion.matches) {
          morphProgress = targetMorph;
        } else if (morphProgress !== targetMorph) {
          const step = dt / MORPH_DURATION_SEC;
          if (morphProgress < targetMorph) {
            morphProgress = Math.min(targetMorph, morphProgress + step);
          } else {
            morphProgress = Math.max(targetMorph, morphProgress - step);
          }
        }

        draw(now / 1000, !reducedMotion.matches);
      }

      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = heroEl.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      targetPX = (lx / Math.max(1, rect.width) - 0.5) * 2;
      targetPY = (ly / Math.max(1, rect.height) - 0.5) * 2;

      const { drawSize, offsetX, offsetY } = getMetrics();
      const inPortrait =
        lx >= offsetX + drawSize * 0.08 &&
        lx <= offsetX + drawSize * 0.92 &&
        ly >= Math.max(0, offsetY) &&
        ly <= rect.height;
      targetMorph = inPortrait ? 1 : 0;
    };

    const onPointerLeave = () => {
      targetPX = 0;
      targetPY = 0;
      targetMorph = 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(heroEl);

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now() / 1000, !reducedMotion.matches);
    });
    ro.observe(stageEl);

    resize();
    draw(performance.now() / 1000, !reducedMotion.matches);

    lastNow = performance.now();
    rafId = requestAnimationFrame(tick);

    heroEl.addEventListener('pointermove', onPointerMove);
    heroEl.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ro.disconnect();
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className={`surface-dark ${styles.hero}`}
      data-obsidian-surface="section"
    >
      {/* Layer 0: Shimmer background */}
      <div className={styles.shimmer} aria-hidden="true" />

      {/* Layer 1: Oversized Harshit Dwivedi. heading — behind portrait, above shimmer */}
      <div className={styles.titleLayer}>
        <div className={styles.revealLine}>
          <h1 className={`h1-hero ${styles.heroTitle} ${styles.revealItem} ${styles.revealDelay1}`}>
            Harshit Dwivedi.
          </h1>
        </div>
      </div>

      {/* Layer 2: Flipped side-profile halftone dot portrait morphing smoothly in 2D to front face */}
      <div ref={stageRef} className={styles.portraitStage}>
        <canvas
          ref={canvasRef}
          className={styles.portraitCanvas}
          role="img"
          aria-label="Halftone dot portrait of Harshit Dwivedi transitioning smoothly from side profile to front view on hover"
        />
      </div>

      {/* Layer 3: Editorial label (top-right) & Independent Developer subtitle (centered above portrait) */}
      <div className={`container ${styles.foregroundTop}`}>
        <div className={styles.revealLine}>
          <span
            className={`editorial-label ${styles.revealItem}`}
            style={{ color: 'var(--accent-lime)' }}
          >
            Professional Profile
          </span>
        </div>
      </div>

      <div className={`container ${styles.foregroundBottom}`}>
        <div className={styles.revealLine}>
          <p className={`${styles.subtitle} ${styles.revealItem} ${styles.revealDelay2}`}>
            Independent Developer
          </p>
        </div>
      </div>
    </section>
  );
}
