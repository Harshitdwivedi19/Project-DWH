'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  getDeviceSimulationProfile,
  getInitialObsidianVisibility,
  saveObsidianVisibility,
} from './accessibility';
import { computeCatPose } from './anatomy';
import {
  createBehaviourController,
  stepBehaviour,
  triggerGuideToContact,
} from './behaviour';
import { createCursorState, tickCursorState, updateCursorOnMove } from './cursor';
import { discoverEnvironment, type EnvironmentSnapshot } from './environment';
import { clearLearningState, loadLearningState } from './learning';
import { createInitialMemory, loadMemory } from './memory';
import { buildNavigationGraph } from './navigation';
import {
  applyExternalImpulse,
  createPhysicsBody,
  FIXED_DT,
  stepPhysics,
} from './physics';
import { renderObsidianScene } from './renderer';
import { discoverToys, refreshToyOrigins, restoreAllToys, tickToys } from './toys';
import styles from './Obsidian.module.css';

export default function Obsidian() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    setVisible(getInitialObsidianVisibility());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onMqChange);
    return () => mq.removeEventListener('change', onMqChange);
  }, []);

  const toggleVisible = () => {
    setVisible((prev) => {
      const next = !prev;
      saveObsidianVisibility(next);
      return next;
    });
  };

  useEffect(() => {
    if (!mounted || !visible || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let env: EnvironmentSnapshot = discoverEnvironment();
    let graph = buildNavigationGraph(env.surfaces);
    let toys = discoverToys();
    let memory = loadMemory();
    let learning = loadLearningState();
    const cursor = createCursorState();
    const ctrl = createBehaviourController();

    const startSurface =
      env.surfaces.find((s) => s.kind === 'divider') ||
      env.surfaces.find((s) => s.kind === 'illustration') ||
      env.surfaces[0];

    const body = createPhysicsBody(
      startSurface ? (startSurface.left + startSurface.right) * 0.45 : 140,
      startSurface ? startSurface.y : window.innerHeight - 40
    );
    body.surfaceId = startSurface?.id ?? null;

    let profile = getDeviceSimulationProfile();
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      profile = getDeviceSimulationProfile();
      env = discoverEnvironment();
      graph = buildNavigationGraph(env.surfaces);
      refreshToyOrigins(toys);
    };
    resize();

    let rafId = 0;
    let lastNow = performance.now();
    let accumulator = 0;
    let lastRender = 0;

    const frame = (now: number) => {
      if (document.hidden) {
        lastNow = now;
        rafId = requestAnimationFrame(frame);
        return;
      }

      const rawDt = Math.min(0.08, (now - lastNow) / 1000);
      lastNow = now;
      accumulator += rawDt;

      while (accumulator >= FIXED_DT) {
        tickCursorState(cursor, FIXED_DT);
        stepBehaviour(ctrl, body, env, graph, cursor, toys, memory, learning, FIXED_DT);
        stepPhysics(
          body,
          env.surfaces,
          ctrl.desiredVx,
          env.viewportWidth,
          env.docHeight,
          FIXED_DT
        );
        tickToys(
          toys,
          env.surfaces,
          body.x,
          body.y,
          body.facing,
          FIXED_DT,
          env.viewportWidth
        );
        accumulator -= FIXED_DT;
      }

      const minFrameMs = 1000 / profile.targetFps;
      if (now - lastRender >= minFrameMs - 1) {
        lastRender = now;
        const scrollY = window.scrollY || window.pageYOffset || 0;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        const pose = computeCatPose(
          body,
          cursor,
          memory,
          profile.scale,
          now / 1000,
          ctrl.stridePhase,
          ctrl.blinkAmount
        );
        renderObsidianScene(ctx, body, pose, toys, scrollY, ctrl.carryingCursor);
      }

      rafId = requestAnimationFrame(frame);
    };

    let prevScrollY = window.scrollY || window.pageYOffset || 0;
    let lastCatClickTime = 0;

    const onPointerMove = (e: PointerEvent) => {
      updateCursorOnMove(cursor, e.clientX, e.clientY);
      // Physical cursor-nudge impulse when cursor sweeps rapidly across Obsidian
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docY = e.clientY + scrollY;
      const dist = Math.hypot(e.clientX - body.x, docY - (body.y - 18));
      if (dist < 34 * profile.scale && cursor.speed > 0.65 && body.grounded) {
        const pushX = Math.sign(body.x - e.clientX || cursor.vx) * 155;
        applyExternalImpulse(body, pushX, -210);
        memory.alertness = Math.min(1, memory.alertness + 0.25);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      // Never intercept real UI controls
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, select, summary, [role="button"]')) {
        return;
      }
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docY = e.clientY + scrollY;
      const dist = Math.hypot(e.clientX - body.x, docY - (body.y - 18));
      if (dist < 48 * profile.scale) {
        const now = performance.now();
        if (now - lastCatClickTime < 2000) {
          // Two clicks on Obsidian within 2 seconds -> guide visitor toward the Contact button
          lastCatClickTime = 0;
          memory.trust = Math.min(1, memory.trust + 0.12);
          triggerGuideToContact(ctrl, body);
          return;
        }
        lastCatClickTime = now;
        // Single click -> gentle boop / playful hop under gravity
        const hopDir = body.x >= e.clientX ? 1 : -1;
        applyExternalImpulse(body, hopDir * 65, -260);
        memory.trust = Math.min(1, memory.trust + 0.08);
        memory.playfulness = Math.min(1, memory.playfulness + 0.06);
      }
    };

    const onScroll = () => {
      const curScrollY = window.scrollY || window.pageYOffset || 0;
      const delta = curScrollY - prevScrollY;
      prevScrollY = curScrollY;
      // Refresh surface geometry & apply subtle inertial gravity response on fast scroll
      if (Math.abs(delta) > 35 && body.grounded) {
        applyExternalImpulse(body, 0, -Math.min(180, Math.abs(delta) * 0.9));
      }
    };

    const onLayoutChange = () => {
      env = discoverEnvironment();
      graph = buildNavigationGraph(env.surfaces);
      refreshToyOrigins(toys);
    };

    const onReset = () => {
      learning = clearLearningState();
      memory = createInitialMemory();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('dwh:layout-change', onLayoutChange);
    window.addEventListener('dwh:obsidian-reset', onReset);
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.cursor = '';
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('dwh:layout-change', onLayoutChange);
      window.removeEventListener('dwh:obsidian-reset', onReset);
      restoreAllToys(toys);
    };
  }, [mounted, visible, reducedMotion]);

  // Re-scan environment & toys cleanly on route transitions while keeping Obsidian mounted
  useEffect(() => {
    if (!mounted) return;
    const t = window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('dwh:layout-change'));
    }, 120);
    return () => window.clearTimeout(t);
  }, [pathname, mounted]);

  if (!mounted) return null;

  return (
    <>
      {visible && !reducedMotion && (
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        className={styles.toggle}
        aria-pressed={visible}
        aria-label={visible ? 'Hide Obsidian virtual cat' : 'Show Obsidian virtual cat'}
        onClick={toggleVisible}
      >
        <span
          className={`${styles.dot} ${visible && !reducedMotion ? styles.dotActive : ''}`}
          aria-hidden="true"
        />
        <span>{visible ? 'Obsidian: on' : 'Obsidian: off'}</span>
      </button>
    </>
  );
}
