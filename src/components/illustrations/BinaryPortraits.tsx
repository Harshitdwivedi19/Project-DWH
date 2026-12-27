'use client';

import { useEffect, useRef } from 'react';
import portraitData from '../../lib/portraitData.json';
import styles from './BinaryPortraits.module.css';

interface Cell {
  gx: number;
  gy: number;
  alpha: number;
  isLime: boolean;
  bit: string;
  phase: number;
  flipTimer: number;
}

function parseCells(encoded: string, grid: number, glyphs: [string, string]): Cell[] {
  const cells: Cell[] = [];
  for (let i = 0; i < encoded.length; i++) {
    const ch = encoded.charCodeAt(i);
    if (ch === 46) continue; // '.'
    const isLime = ch >= 65 && ch <= 79;
    const level = isLime ? ch - 64 : ch - 96;
    if (level <= 0) continue;
    const gx = i % grid;
    const gy = Math.floor(i / grid);
    // Deterministic pseudo-random seed per cell
    const seed = (gx * 73856093) ^ (gy * 19349663);
    cells.push({
      gx,
      gy,
      alpha: level / 15,
      isLime,
      bit: (seed & 1) === 0 ? glyphs[0] : glyphs[1],
      phase: ((seed >>> 2) % 1000) / 1000 * Math.PI * 2,
      flipTimer: ((seed >>> 5) % 400) / 100,
    });
  }
  return cells;
}

const cachedByKey = new Map<string, Cell[]>();

function getCachedCells(which: 'side' | 'front', glyphs: [string, string]): Cell[] {
  const key = `${which}:${glyphs[0]}${glyphs[1]}`;
  let base = cachedByKey.get(key);
  if (!base) {
    base = parseCells(
      which === 'side' ? portraitData.side : portraitData.front,
      portraitData.grid,
      glyphs
    );
    cachedByKey.set(key, base);
  }
  return base.map((c) => ({ ...c }));
}

export default function BinaryPortraits({
  mode = 'layered',
  glyphs = ['0', '1'],
  depth3d = false,
}: {
  mode?: 'layered' | 'front';
  glyphs?: [string, string];
  depth3d?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grid = portraitData.grid;
    const sideCells = mode === 'layered' ? getCachedCells('side', glyphs) : [];
    const frontCells = getCachedCells('front', glyphs);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.max(200, Math.floor(Math.min(rect.width, rect.height || rect.width)));
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawLayer = (
      cells: Cell[],
      size: number,
      offsetX: number,
      offsetY: number,
      scale: number,
      baseOpacity: number,
      monoRgb: string,
      time: number,
      animate: boolean,
      use3d: boolean
    ) => {
      const cellSize = (size * scale) / grid;
      const baseFontSize = Math.max(5, Math.round(cellSize * 1.12));
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';

      const yaw = use3d
        ? (animate ? Math.sin(time * 0.55) * 0.18 : 0) + smoothPX * 0.28
        : 0;
      const pitch = use3d
        ? (animate ? Math.cos(time * 0.42) * 0.08 : 0) - smoothPY * 0.18
        : 0;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const focal = 2.4;

      if (!use3d) {
        ctx.font = `600 ${baseFontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      }

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        let driftX = 0;
        let driftY = 0;
        let pulseLime = false;

        if (animate && c.alpha > 0.25) {
          const wave = Math.sin(time * 0.8 + c.phase);
          if (wave > 0.94) {
            driftX = Math.cos(time * 1.3 + c.phase) * 0.9;
            driftY = Math.sin(time * 1.1 + c.phase) * 0.9;
          }
          if (!c.isLime && Math.sin(time * 0.45 + c.phase * 3.1) > 0.992) {
            pulseLime = true;
          }
        }

        let x: number;
        let y: number;
        let depthScale = 1;

        if (use3d) {
          // Normalized [-0.5, 0.5] coordinates + facial relief Z from luminance & centrality
          const nx = (c.gx + 0.5) / grid - 0.5;
          const ny = (c.gy + 0.5) / grid - 0.5;
          const radial = Math.max(0, 1 - Math.hypot(nx * 1.35, (ny + 0.08) * 1.25));
          const nz = (c.alpha * 0.16 + radial * 0.14) - 0.08;

          // 3D rotation (Yaw around Y, Pitch around X)
          const rx = nx * cosY - nz * sinY;
          const rz1 = nx * sinY + nz * cosY;
          const ry = ny * cosP - rz1 * sinP;
          const rz = ny * sinP + rz1 * cosP;

          const persp = focal / (focal - rz);
          depthScale = persp;
          x = offsetX + (rx * persp + 0.5) * size * scale + driftX;
          y = offsetY + (ry * persp + 0.5) * size * scale + driftY;
          const fs = Math.max(4, Math.round(baseFontSize * persp));
          ctx.font = `600 ${fs}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        } else {
          x = offsetX + (c.gx + 0.5) * cellSize + driftX;
          y = offsetY + (c.gy + 0.5) * cellSize + driftY;
        }

        const a = Math.min(1, c.alpha * baseOpacity * (use3d ? Math.min(1.15, depthScale) : 1));
        if (c.isLime || pulseLime) {
          ctx.fillStyle = `rgba(200, 243, 107, ${Math.min(1, a * 1.15).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(${monoRgb}, ${a.toFixed(2)})`;
        }
        ctx.fillText(c.bit, x, y);
      }
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const time = now / 1000;
      const animate = !reducedMotion.matches;

      if (animate) {
        smoothPX += (pointerX - smoothPX) * Math.min(1, dt * 4);
        smoothPY += (pointerY - smoothPY) * Math.min(1, dt * 4);

        // Occasional calm bit flips across a tiny subset
        for (let i = 0; i < frontCells.length; i += 7) {
          const c = frontCells[i];
          c.flipTimer -= dt;
          if (c.flipTimer <= 0) {
            c.bit = c.bit === glyphs[0] ? glyphs[1] : glyphs[0];
            c.flipTimer = 2.4 + ((i % 17) * 0.35);
          }
        }
        for (let i = 0; i < sideCells.length; i += 11) {
          const c = sideCells[i];
          c.flipTimer -= dt;
          if (c.flipTimer <= 0) {
            c.bit = c.bit === glyphs[0] ? glyphs[1] : glyphs[0];
            c.flipTimer = 3.1 + ((i % 13) * 0.4);
          }
        }
      }

      const rect = wrapper.getBoundingClientRect();
      const size = Math.max(200, Math.floor(Math.min(rect.width, rect.height || rect.width)));
      ctx.clearRect(0, 0, size, size);

      if (mode === 'layered') {
        // Side-profile portrait (looking left, with glasses) behind on the left so profile & glasses are clearly visible
        drawLayer(
          sideCells,
          size,
          -size * 0.05 + smoothPX * 5,
          -size * 0.02 + smoothPY * 4,
          0.84,
          0.52,
          '224, 224, 224',
          time,
          animate,
          depth3d
        );
        // Frontal portrait in the foreground, offset right & down
        drawLayer(
          frontCells,
          size,
          size * 0.13 - smoothPX * 7,
          size * 0.06 - smoothPY * 5,
          0.90,
          0.96,
          '255, 255, 255',
          time,
          animate,
          depth3d
        );
      } else {
        drawLayer(
          frontCells,
          size,
          size * 0.03,
          size * 0.02,
          0.94,
          0.94,
          '255, 255, 255',
          time,
          animate,
          depth3d
        );
      }

      if (animate && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !reducedMotion.matches && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );

    resize();
    renderFrame(performance.now());
    observer.observe(wrapper);

    const resizeObs = new ResizeObserver(() => {
      resize();
      if (reducedMotion.matches) renderFrame(performance.now());
    });
    resizeObs.observe(wrapper);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onVisChange = () => {
      if (!document.hidden && isVisible && !reducedMotion.matches && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener('visibilitychange', onVisChange);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [mode, glyphs[0], glyphs[1], depth3d]);

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        role="img"
        aria-label={
          mode === 'layered'
            ? 'Layered binary-character portraits of Harshit Dwivedi, combining a side profile wearing glasses behind a frontal portrait'
            : 'Binary-character frontal portrait of Harshit Dwivedi'
        }
      />
    </div>
  );
}
