'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import styles from './PageTransition.module.css';

type Phase = 'idle' | 'covering' | 'revealing';

const COVER_DURATION_MS = 280;
const REVEAL_DURATION_MS = 440;
const FAILSAFE_MS = 1800;

function formatRouteLabel(path: string): string {
  const clean = path.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
  if (clean === '/') return 'Home';
  if (clean === '/work') return 'Work';
  if (clean === '/about') return 'About me';
  if (clean === '/legal') return 'Legal & Compliance';
  return clean.replace(/^\//, '').replace(/-/g, ' ');
}

export default function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState('');

  const phaseRef = useRef<Phase>('idle');
  const pendingHrefRef = useRef<string | null>(null);
  const lastPathnameRef = useRef<string>(pathname);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const setPhaseSafe = (next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const runReveal = () => {
    clearTimers();
    setPhaseSafe('revealing');
    const id = window.setTimeout(() => {
      pendingHrefRef.current = null;
      setPhaseSafe('idle');
    }, REVEAL_DURATION_MS);
    timersRef.current.push(id);
  };

  // Trigger reveal once the new route renders
  useEffect(() => {
    if (pathname === lastPathnameRef.current) return;
    lastPathnameRef.current = pathname;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pendingHrefRef.current = null;
      setPhaseSafe('idle');
      return;
    }

    if (phaseRef.current === 'covering') {
      // Brief pause keeps the transition crisp and avoids a jarring 1-frame flash
      clearTimers();
      const id = window.setTimeout(runReveal, 70);
      timersRef.current.push(id);
    }
  }, [pathname]);

  // Intercept internal link clicks for smooth curtain navigation
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a');
      if (!anchor) return;
      if (anchor.hasAttribute('download')) return;
      if (anchor.target && anchor.target !== '_self') return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;
      if (
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
      const nextPath = url.pathname.replace(/\/+$/, '') || '/';

      // Same-page hash navigation stays native smooth-scroll
      if (nextPath === currentPath) return;

      // Ignore repeated clicks mid-transition
      if (phaseRef.current !== 'idle') {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      const destination = `${url.pathname}${url.search}${url.hash}`;
      pendingHrefRef.current = destination;
      setLabel(formatRouteLabel(url.pathname));
      setPhaseSafe('covering');

      // Prefetch target route while curtain rises
      try {
        router.prefetch(destination);
      } catch {
        // ignore prefetch errors
      }

      const pushId = window.setTimeout(() => {
        router.push(destination);
      }, COVER_DURATION_MS);

      // Failsafe: never leave curtain stuck if navigation stalls or errors
      const failsafeId = window.setTimeout(() => {
        if (phaseRef.current === 'covering') {
          runReveal();
        }
      }, FAILSAFE_MS);

      timersRef.current.push(pushId, failsafeId);
    };

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      clearTimers();
    };
  }, [router]);

  const overlayClass = [
    styles.overlay,
    phase !== 'idle' ? styles.overlayActive : '',
    phase === 'covering' ? styles.phaseCovering : '',
    phase === 'revealing' ? styles.phaseRevealing : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={overlayClass} aria-hidden="true">
      <div className={styles.curtain}>
        <div className={styles.limeEdgeTop} />
        <div className={styles.markWrap}>
          <span className={styles.wordmark}>
            dwh<span className={styles.dot}>.</span>
          </span>
          {label && <span className={styles.routeLabel}>{label}</span>}
        </div>
        <div className={styles.limeEdgeBottom} />
      </div>
    </div>
  );
}
