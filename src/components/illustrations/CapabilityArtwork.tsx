'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './CapabilityArtwork.module.css';

type Breakpoint = 'desktop' | 'tablet' | 'mobile';
type SystemNode = 'ui' | 'api' | 'policy' | 'state';

const NODE_INFO: Record<SystemNode, { code: string; label: string; detail: string }> = {
  ui: {
    code: 'SURFACE',
    label: 'SURFACE',
    detail: 'The visible interface you interact with—kept fast, readable, and responsive on every screen.',
  },
  api: {
    code: 'SCHEMA',
    label: 'SCHEMA',
    detail: 'The structure and rules that keep data shaped cleanly as it moves between parts of the app.',
  },
  policy: {
    code: 'KERNEL',
    label: 'KERNEL',
    detail: 'The core logic running in your browser, driving how interactive elements behave in real time.',
  },
  state: {
    code: 'MEMORY',
    label: 'MEMORY',
    detail: 'What the browser remembers locally—like your preferences—without sending data to a server.',
  },
};

const BREAKPOINTS: Breakpoint[] = ['desktop', 'tablet', 'mobile'];

const BP_LAYOUTS: Record<
  Breakpoint,
  {
    frame: { x: number; w: number };
    hero: { x: number; y: number; w: number; h: number };
    bar1: { x: number; y: number; w: number };
    bar2: { x: number; y: number; w: number };
    cardA: { x: number; y: number; w: number; h: number };
    cardB: { x: number; y: number; w: number; h: number };
    aside: { x: number; y: number; w: number; h: number; opacity: number };
  }
> = {
  desktop: {
    frame: { x: 16, w: 488 },
    hero: { x: 34, y: 58, w: 220, h: 58 },
    bar1: { x: 46, y: 72, w: 140 },
    bar2: { x: 46, y: 90, w: 180 },
    cardA: { x: 34, y: 132, w: 104, h: 66 },
    cardB: { x: 150, y: 132, w: 104, h: 66 },
    aside: { x: 274, y: 58, w: 212, h: 140, opacity: 1 },
  },
  tablet: {
    frame: { x: 88, w: 344 },
    hero: { x: 106, y: 56, w: 308, h: 56 },
    bar1: { x: 118, y: 70, w: 170 },
    bar2: { x: 118, y: 88, w: 220 },
    cardA: { x: 106, y: 124, w: 148, h: 76 },
    cardB: { x: 266, y: 124, w: 148, h: 76 },
    aside: { x: 266, y: 124, w: 148, h: 76, opacity: 0 },
  },
  mobile: {
    frame: { x: 168, w: 184 },
    hero: { x: 184, y: 54, w: 152, h: 52 },
    bar1: { x: 196, y: 68, w: 96 },
    bar2: { x: 196, y: 84, w: 118 },
    cardA: { x: 184, y: 116, w: 152, h: 40 },
    cardB: { x: 184, y: 164, w: 152, h: 36 },
    aside: { x: 184, y: 164, w: 152, h: 36, opacity: 0 },
  },
};

const TRANSITION_STYLE = {
  transition: 'all 440ms cubic-bezier(0.22, 1, 0.36, 1)',
};

export default function CapabilityArtwork() {
  const [bp, setBp] = useState<Breakpoint>('desktop');
  const [bpPaused, setBpPaused] = useState(false);
  const [bpIndicator, setBpIndicator] = useState({ left: 0, width: 0 });
  const bpBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeNode, setActiveNode] = useState<SystemNode>('policy');
  const nodeBtnRefs = useRef<Partial<Record<SystemNode, HTMLButtonElement | null>>>({});
  const nodeIndicatorRef = useRef<HTMLSpanElement>(null);
  const nodeAnimRef = useRef<Animation | null>(null);
  const prevNodeRect = useRef<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const syncBp = () => {
      const idx = BREAKPOINTS.indexOf(bp);
      const el = bpBtnRefs.current[idx];
      if (el) {
        setBpIndicator({ left: el.offsetLeft, width: el.offsetWidth });
      }
    };
    syncBp();
    const container = bpBtnRefs.current[0]?.parentElement;
    const ro = container ? new ResizeObserver(syncBp) : null;
    if (container && ro) ro.observe(container);
    window.addEventListener('resize', syncBp);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncBp);
    };
  }, [bp]);

  useEffect(() => {
    const btn = nodeBtnRefs.current[activeNode];
    const ind = nodeIndicatorRef.current;
    if (!btn || !ind) return;

    const nextLeft = btn.offsetLeft;
    const nextWidth = btn.offsetWidth;
    const prev = prevNodeRect.current;
    prevNodeRect.current = { left: nextLeft, width: nextWidth };

    // Cancel any previous WAAPI animation so inline styles are never overridden
    nodeAnimRef.current?.cancel();
    nodeAnimRef.current = null;

    ind.style.width = `${nextWidth}px`;
    ind.style.transform = `translateX(${nextLeft}px)`;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prev || reduced) return;

    const dist = Math.abs(nextLeft - prev.left);
    const arcHeight = Math.min(26, Math.max(10, dist * 0.14));
    const midX = (prev.left + nextLeft) * 0.5;
    const midW = (prev.width + nextWidth) * 0.5;

    // Use fill: 'none' so once the jump lands, inline styles own position/width
    // and remain 100% responsive to any subsequent container or viewport resize.
    const anim = ind.animate(
      [
        {
          transform: `translate(${prev.left}px, 0px) scale(1)`,
          width: `${prev.width}px`,
        },
        {
          transform: `translate(${midX}px, ${-arcHeight}px) scale(1.06)`,
          width: `${midW}px`,
          offset: 0.48,
        },
        {
          transform: `translate(${nextLeft}px, 0px) scale(1)`,
          width: `${nextWidth}px`,
        },
      ],
      {
        duration: 620,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'none',
      }
    );
    nodeAnimRef.current = anim;
    anim.onfinish = () => {
      if (nodeAnimRef.current === anim) nodeAnimRef.current = null;
    };
  }, [activeNode]);

  useEffect(() => {
    const syncNode = () => {
      const btn = nodeBtnRefs.current[activeNode];
      const ind = nodeIndicatorRef.current;
      if (!btn || !ind) return;
      nodeAnimRef.current?.cancel();
      nodeAnimRef.current = null;
      ind.style.width = `${btn.offsetWidth}px`;
      ind.style.transform = `translateX(${btn.offsetLeft}px)`;
      prevNodeRect.current = { left: btn.offsetLeft, width: btn.offsetWidth };
    };
    const container = nodeIndicatorRef.current?.parentElement;
    const ro = container ? new ResizeObserver(syncNode) : null;
    if (container && ro) ro.observe(container);
    window.addEventListener('resize', syncNode);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncNode);
    };
  }, [activeNode]);

  useEffect(() => {
    if (bpPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setBp((prev) => BREAKPOINTS[(BREAKPOINTS.indexOf(prev) + 1) % BREAKPOINTS.length]);
    }, 2400);
    return () => window.clearInterval(id);
  }, [bpPaused]);

  const layout = BP_LAYOUTS[bp];

  return (
    <div className={styles.grid}>
      {/* Digital Experiences Illustration */}
      <article
        className={styles.cardPrimary}
        data-obsidian-surface="illustration"
        data-reveal="visible"
        onMouseEnter={() => setBpPaused(true)}
        onMouseLeave={() => setBpPaused(false)}
      >
        <div className={styles.headerRow}>
          <span className={styles.tag}>Interface Layout</span>
          <div className={styles.controls} role="group" aria-label="Preview viewport layout">
            <span
              className={styles.bpIndicator}
              style={{
                width: `${bpIndicator.width}px`,
                transform: `translateX(${bpIndicator.left}px)`,
              }}
              aria-hidden="true"
            />
            {BREAKPOINTS.map((mode, idx) => (
              <button
                key={mode}
                ref={(el) => {
                  bpBtnRefs.current[idx] = el;
                }}
                type="button"
                className={`${styles.pill} ${bp === mode ? styles.pillActive : ''}`}
                onMouseEnter={() => setBp(mode)}
                onFocus={() => setBp(mode)}
                onClick={() => setBp(mode)}
                aria-pressed={bp === mode}
              >
                {mode === 'desktop' ? '1440px' : mode === 'tablet' ? '768px' : '390px'}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.stage}>
          <svg
            className={styles.svg}
            viewBox="0 0 520 230"
            role="img"
            aria-label={`Interactive responsive layout wireframe set to ${bp} proportions`}
          >
            {/* Outer frame */}
            <rect
              x={layout.frame.x}
              y={14}
              width={layout.frame.w}
              height={202}
              rx={4}
              fill="#FFFFFF"
              stroke="#08090B"
              strokeWidth={1.5}
              style={TRANSITION_STYLE}
            />
            {/* Top bar */}
            <line
              x1={layout.frame.x}
              y1={40}
              x2={layout.frame.x + layout.frame.w}
              y2={40}
              stroke="#08090B"
              strokeWidth={1}
              strokeOpacity={0.2}
              style={TRANSITION_STYLE}
            />
            {/* Persistent morphing blocks */}
            <rect
              x={layout.hero.x}
              y={layout.hero.y}
              width={layout.hero.w}
              height={layout.hero.h}
              fill="#111318"
              rx={2}
              style={TRANSITION_STYLE}
            />
            <rect
              x={layout.bar1.x}
              y={layout.bar1.y}
              width={layout.bar1.w}
              height={9}
              fill="#C8F36B"
              rx={1}
              style={TRANSITION_STYLE}
            />
            <rect
              x={layout.bar2.x}
              y={layout.bar2.y}
              width={layout.bar2.w}
              height={6}
              fill="#FFFFFF"
              fillOpacity={0.5}
              rx={1}
              style={TRANSITION_STYLE}
            />
            <rect
              x={layout.aside.x}
              y={layout.aside.y}
              width={layout.aside.w}
              height={layout.aside.h}
              fill="#F0F2F5"
              stroke="#08090B"
              strokeOpacity={0.2}
              opacity={layout.aside.opacity}
              rx={2}
              style={TRANSITION_STYLE}
            />
            <rect
              x={layout.cardA.x}
              y={layout.cardA.y}
              width={layout.cardA.w}
              height={layout.cardA.h}
              fill="#C8F36B"
              rx={2}
              style={TRANSITION_STYLE}
            />
            <rect
              x={layout.cardB.x}
              y={layout.cardB.y}
              width={layout.cardB.w}
              height={layout.cardB.h}
              fill="#F0F2F5"
              stroke="#08090B"
              strokeOpacity={0.2}
              rx={2}
              style={TRANSITION_STYLE}
            />
            {/* Detachable decorative tokens for Obsidian */}
            <g data-obsidian-toy="token-circle" transform="translate(474, 27)">
              <circle cx="0" cy="0" r="6" fill="#C8F36B" stroke="#08090B" strokeWidth="1" />
            </g>
            <g data-obsidian-toy="token-block" transform="translate(454, 22)">
              <rect x="0" y="0" width="10" height="10" fill="#111318" rx="1" />
            </g>
          </svg>
        </div>

        <div>
          <h3 className={styles.title}>Digital experiences</h3>
          <p className={`${styles.desc} ${styles.descLight}`}>
            Clear type hierarchy, twelve-column grids, and browser interfaces
            built with semantic HTML and restrained motion.
          </p>
        </div>
      </article>

      {/* Connected Systems Illustration */}
      <article
        className={styles.cardSecondary}
        data-obsidian-surface="illustration"
        data-reveal="visible"
      >
        <div className={styles.headerRow}>
          <span className={styles.tag}>System Architecture</span>
          <div className={styles.darkControls} role="group" aria-label="Inspect system node">
            <span
              ref={nodeIndicatorRef}
              className={styles.nodeIndicator}
              aria-hidden="true"
            />
            {(Object.keys(NODE_INFO) as SystemNode[]).map((nodeKey) => (
              <button
                key={nodeKey}
                ref={(el) => {
                  nodeBtnRefs.current[nodeKey] = el;
                }}
                type="button"
                className={`${styles.pill} ${styles.darkPill} ${
                  activeNode === nodeKey ? styles.darkPillActive : ''
                }`}
                onMouseEnter={() => setActiveNode(nodeKey)}
                onFocus={() => setActiveNode(nodeKey)}
                onClick={() => setActiveNode(nodeKey)}
                aria-pressed={activeNode === nodeKey}
              >
                {NODE_INFO[nodeKey].code}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.stageDark}>
          <svg
            className={styles.svg}
            viewBox="0 0 380 230"
            role="img"
            aria-label="Interactive connected systems diagram"
          >
            {/* Connections */}
            <path
              d="M88 62 L190 115 L292 62 M190 115 L88 175 M190 115 L292 175"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth={1.5}
            />
            <path
              id="active-signal-path"
              d={
                activeNode === 'ui'
                  ? 'M88 62 L190 115'
                  : activeNode === 'api'
                    ? 'M292 62 L190 115'
                    : activeNode === 'state'
                      ? 'M292 175 L190 115'
                      : 'M88 175 L190 115 L292 62'
              }
              fill="none"
              stroke="#C8F36B"
              strokeWidth={2.2}
              strokeDasharray="6 4"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="20"
                to="0"
                dur="1.4s"
                repeatCount="indefinite"
              />
            </path>

            {/* Interactive Nodes */}
            {[
              { id: 'ui' as SystemNode, cx: 88, cy: 62, r: 24, label: 'SURFACE' },
              { id: 'api' as SystemNode, cx: 292, cy: 62, r: 24, label: 'SCHEMA' },
              { id: 'policy' as SystemNode, cx: 190, cy: 115, r: 24, label: 'KERNEL' },
              { id: 'state' as SystemNode, cx: 292, cy: 175, r: 24, label: 'MEMORY' },
            ].map((n) => {
              const isSelected = activeNode === n.id;
              return (
                <g
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${NODE_INFO[n.id].label} (${n.label})`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveNode(n.id)}
                  onMouseEnter={() => setActiveNode(n.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveNode(n.id);
                    }
                  }}
                  style={{ cursor: 'pointer', outline: 'none' }}
                >
                  {isSelected && (
                    <circle
                      cx={n.cx}
                      cy={n.cy}
                      r={n.r + 7}
                      fill="none"
                      stroke="rgba(200, 243, 107, 0.4)"
                      strokeWidth={1.2}
                    />
                  )}
                  <circle
                    cx={n.cx}
                    cy={n.cy}
                    r={isSelected ? n.r + 2 : n.r - 2}
                    fill={isSelected ? '#C8F36B' : '#111318'}
                    stroke={isSelected ? '#C8F36B' : 'rgba(255,255,255,0.48)'}
                    strokeWidth={1.5}
                    style={{ transition: 'all 220ms ease' }}
                  />
                  <text
                    x={n.cx}
                    y={n.cy + 3.5}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    letterSpacing="0.06em"
                    fill={isSelected ? '#08090B' : '#FFFFFF'}
                    style={{ pointerEvents: 'none', userSelect: 'none' }}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}

            {/* Orbiting decorative toys for Obsidian */}
            <g data-obsidian-toy="node-orb" transform="translate(90, 175)">
              <circle cx="0" cy="0" r="8" fill="#C8F36B" />
            </g>
            <g data-obsidian-toy="node-particle" transform="translate(190, 42)">
              <circle cx="0" cy="0" r="5" fill="#FFFFFF" />
            </g>
          </svg>
        </div>

        <div>
          <h3 className={styles.title}>Connected systems</h3>
          <p className={`${styles.desc} ${styles.descDark}`}>
            <strong>{NODE_INFO[activeNode].label}:</strong> {NODE_INFO[activeNode].detail}
          </p>
        </div>
      </article>
    </div>
  );
}
