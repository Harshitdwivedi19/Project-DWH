'use client';

import { useEffect, useRef, useState } from 'react';
import portraitData from '../../lib/portraitData.json';
import portraitContours from '../../lib/portraitContours.json';
import styles from './LineMorphPortrait.module.css';

interface LineSeg {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  lime: boolean;
}

const LINE_COUNT = 240;
const PHASES = [
  'Formation',
  'Individual',
  'Company',
  'Product',
  'Continuity',
] as const;

function buildFormationLines(portrait: LineSeg[]): LineSeg[] {
  // Scatter each portrait line outward in varied directions so they converge from all sides
  return portrait.map((seg, i) => {
    const angle = ((i * 137.5) % 360) * (Math.PI / 180);
    const radius = 0.42 + ((i * 29) % 18) / 100;
    const cx = 0.5 + Math.cos(angle) * radius;
    const cy = 0.5 + Math.sin(angle) * radius;
    const len = 0.05 + ((i * 13) % 8) / 100;
    const dir = angle + Math.PI * 0.5;
    return {
      x1: cx - Math.cos(dir) * len * 0.5,
      y1: cy - Math.sin(dir) * len * 0.5,
      x2: cx + Math.cos(dir) * len * 0.5,
      y2: cy + Math.sin(dir) * len * 0.5,
      lime: seg.lime,
    };
  });
}

function buildPortraitLines(): LineSeg[] {
  const raw: LineSeg[] = [];

  // 1. Primary strokes from Sobel differentiation + RK2 streamline integration
  for (const [x1, y1, x2, y2, isLime] of portraitContours as Array<
    [number, number, number, number, number]
  >) {
    raw.push({
      x1,
      y1,
      x2,
      y2,
      lime: isLime === 1,
    });
  }

  // 2. Supplement with fine horizontal facial luminance runs if needed
  const grid = portraitData.grid;
  const enc = portraitData.front;
  for (let gy = 14; gy < grid - 10; gy += 3) {
    let gx = 0;
    while (gx < grid) {
      const ch = enc.charCodeAt(gy * grid + gx);
      if (ch === 46) {
        gx++;
        continue;
      }
      const startX = gx;
      while (gx < grid && enc.charCodeAt(gy * grid + gx) !== 46) gx++;
      if (gx - startX >= 4 && raw.length < LINE_COUNT) {
        raw.push({
          x1: startX / grid,
          y1: gy / grid,
          x2: gx / grid,
          y2: gy / grid,
          lime: false,
        });
      }
    }
  }

  const out: LineSeg[] = [];
  if (raw.length === 0) return out;
  for (let i = 0; i < LINE_COUNT; i++) {
    const src = raw[Math.floor((i / LINE_COUNT) * raw.length)];
    out.push({ ...src });
  }
  return out;
}

function buildCompanyLines(): LineSeg[] {
  const segs: LineSeg[] = [];
  for (let i = 0; i < 16; i++) {
    const t = i / 16;
    segs.push({
      x1: 0.14 + t * 0.72,
      y1: 0.84,
      x2: 0.14 + (t + 0.045) * 0.72,
      y2: 0.84,
      lime: i % 4 === 0,
    });
  }
  for (let i = 0; i < 16; i++) {
    if (i < 8) {
      const k = i / 8;
      segs.push({
        x1: 0.18 + k * 0.32,
        y1: 0.30 - k * 0.14,
        x2: 0.22 + k * 0.32,
        y2: 0.28 - k * 0.14,
        lime: true,
      });
    } else {
      const k = (i - 8) / 8;
      segs.push({
        x1: 0.50 + k * 0.32,
        y1: 0.16 + k * 0.14,
        x2: 0.54 + k * 0.32,
        y2: 0.18 + k * 0.14,
        lime: true,
      });
    }
  }
  const floors = [0.32, 0.45, 0.58, 0.71];
  for (const fy of floors) {
    for (let c = 0; c < 12; c++) {
      segs.push({
        x1: 0.20 + c * 0.05,
        y1: fy,
        x2: 0.245 + c * 0.05,
        y2: fy,
        lime: fy === 0.32,
      });
    }
  }
  const cols = [0.20, 0.32, 0.44, 0.56, 0.68, 0.80];
  for (const cx of cols) {
    for (let r = 0; r < 16; r++) {
      const y1 = 0.32 + r * 0.0325;
      segs.push({
        x1: cx,
        y1,
        x2: cx,
        y2: y1 + 0.028,
        lime: cx === 0.20 || cx === 0.80,
      });
    }
  }
  while (segs.length < LINE_COUNT) {
    const idx = segs.length;
    const row = Math.floor((idx % 12) / 3);
    const col = idx % 4;
    const x = 0.24 + col * 0.12;
    const y = 0.38 + row * 0.13;
    segs.push({ x1: x, y1: y, x2: x + 0.05, y2: y, lime: idx % 5 === 0 });
  }
  return segs.slice(0, LINE_COUNT);
}

function buildProductLines(): LineSeg[] {
  const segs: LineSeg[] = [];
  for (let i = 0; i < 22; i++) {
    const t = i / 22;
    segs.push({ x1: 0.12 + t * 0.76, y1: 0.18, x2: 0.12 + (t + 0.04) * 0.76, y2: 0.18, lime: false });
    segs.push({ x1: 0.12 + t * 0.76, y1: 0.82, x2: 0.12 + (t + 0.04) * 0.76, y2: 0.82, lime: false });
  }
  for (let i = 0; i < 18; i++) {
    const t = i / 18;
    segs.push({ x1: 0.12, y1: 0.18 + t * 0.64, x2: 0.12, y2: 0.18 + (t + 0.048) * 0.64, lime: false });
    segs.push({ x1: 0.88, y1: 0.18 + t * 0.64, x2: 0.88, y2: 0.18 + (t + 0.048) * 0.64, lime: false });
  }
  for (let i = 0; i < 16; i++) {
    const t = i / 16;
    segs.push({ x1: 0.12 + t * 0.76, y1: 0.27, x2: 0.12 + (t + 0.055) * 0.76, y2: 0.27, lime: i < 3 });
  }
  for (let i = 0; i < 14; i++) {
    const t = i / 14;
    segs.push({ x1: 0.30, y1: 0.27 + t * 0.55, x2: 0.30, y2: 0.27 + (t + 0.06) * 0.55, lime: false });
  }
  for (let i = 0; i < 7; i++) {
    const y = 0.34 + i * 0.06;
    segs.push({ x1: 0.16, y1: y, x2: 0.26, y2: y, lime: i === 0 });
  }
  for (let i = 0; i < 20; i++) {
    const x = 0.35 + (i / 20) * 0.46;
    const wave = Math.sin(i * 0.55) * 0.07;
    segs.push({ x1: x, y1: 0.44 + wave, x2: x + 0.024, y2: 0.44 - wave * 0.5, lime: true });
  }
  while (segs.length < LINE_COUNT) {
    const i = segs.length;
    const row = i % 7;
    const y = 0.56 + row * 0.034;
    const w = 0.18 + ((i * 37) % 26) / 100;
    segs.push({ x1: 0.35, y1: y, x2: Math.min(0.84, 0.35 + w), y2: y, lime: row === 6 });
  }
  return segs.slice(0, LINE_COUNT);
}

let cachedStages: LineSeg[][] | null = null;
function getStages(): LineSeg[][] {
  if (!cachedStages) {
    const individual = buildPortraitLines();
    const formation = buildFormationLines(individual);
    const company = buildCompanyLines();
    const product = buildProductLines();
    cachedStages = [formation, individual, company, product, formation];
  }
  return cachedStages;
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function LineMorphPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [phaseIdx, setPhaseIdx] = useState(1);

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
    let smoothProgress = 0.25; // start near Individual if reduced-motion
    let targetProgress = 0.25;
    let lastScrollTime = 0;
    let ambientTime = 0;
    let lastNow = performance.now();

    const updateScrollTarget = () => {
      const section = wrapper.closest('section') || wrapper;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Map section travel through viewport from entering bottom to leaving top
      const totalTravel = vh + rect.height;
      const raw = (vh - rect.top) / Math.max(1, totalTravel);
      targetProgress = Math.max(0, Math.min(1, raw));
    };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.max(200, Math.floor(rect.width));
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      if (reducedMotion.matches) {
        smoothProgress = 0.25; // Static Individual portrait
      } else {
        // Blend scroll-driven progression with gentle continuous drift when idle
        const idleSec = (now - lastScrollTime) / 1000;
        if (idleSec > 1.8) {
          ambientTime += dt * 0.055;
          targetProgress = (targetProgress + dt * 0.045) % 1;
        }
        // Handle wrap-around smoothly
        let diff = targetProgress - smoothProgress;
        if (diff < -0.5) diff += 1;
        if (diff > 0.5) diff -= 1;
        smoothProgress = (smoothProgress + diff * Math.min(1, dt * 6) + 1) % 1;
      }

      // 4 transitions across 5 stages: 0(Formation)->1(Individual)->2(Company)->3(Product)->4(Continuity)
      const scaled = smoothProgress * 4;
      const segIndex = Math.min(3, Math.floor(scaled));
      const localT = scaled - segIndex;
      // Brief hold at each recognizable form (0.0..0.28 holds current, 0.28..1.0 morphs to next)
      const rawMorph = localT < 0.28 ? 0 : (localT - 0.28) / 0.72;

      const activeDisplayIdx = Math.min(4, Math.round(scaled));
      setPhaseIdx((prev) => (prev !== activeDisplayIdx ? activeDisplayIdx : prev));

      const fromSet = stages[segIndex];
      const toSet = stages[segIndex + 1];

      const rect = wrapper.getBoundingClientRect();
      const size = Math.max(200, Math.floor(rect.width));
      const pad = size * 0.06;
      const drawSize = size - pad * 2;

      ctx.clearRect(0, 0, size, size);
      ctx.lineCap = 'round';

      for (let i = 0; i < LINE_COUNT; i++) {
        const a = fromSet[i];
        const b = toSet[i];
        if (!a || !b) continue;

        const stagger = (i / LINE_COUNT) * 0.24;
        const localProgress = Math.max(
          0,
          Math.min(1, (rawMorph - stagger * 0.45) / (1 - stagger * 0.45))
        );
        const t = easeInOutCubic(localProgress);

        const breath = !reducedMotion.matches
          ? Math.sin(ambientTime * 8 + i * 0.3) * 0.002
          : 0;

        const x1 = pad + (a.x1 + (b.x1 - a.x1) * t + breath) * drawSize;
        const y1 = pad + (a.y1 + (b.y1 - a.y1) * t) * drawSize;
        const x2 = pad + (a.x2 + (b.x2 - a.x2) * t + breath) * drawSize;
        const y2 = pad + (a.y2 + (b.y2 - a.y2) * t) * drawSize;

        const isLime = t < 0.5 ? a.lime : b.lime;
        ctx.strokeStyle = isLime ? '#C8F36B' : 'rgba(255, 255, 255, 0.88)';
        ctx.lineWidth = isLime ? 1.65 : 1.2;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      if (!reducedMotion.matches && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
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
          rafId = requestAnimationFrame(render);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );

    resize();
    updateScrollTarget();
    smoothProgress = targetProgress;
    render(performance.now());
    observer.observe(wrapper);

    const resizeObs = new ResizeObserver(() => {
      resize();
      if (reducedMotion.matches) render(performance.now());
    });
    resizeObs.observe(wrapper);
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div>
      <div ref={wrapperRef} className={styles.wrapper}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          role="img"
          aria-label="Scroll-driven line morphing animation transitioning through Formation, Harshit Dwivedi's portrait, Company structure, Software Product interface, and Continuity"
        />
      </div>
      <div className={styles.phaseBar} aria-live="polite">
        {PHASES.map((label, idx) => (
          <span
            key={label}
            className={phaseIdx === idx ? styles.phaseActive : undefined}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
