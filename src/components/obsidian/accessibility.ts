const VISIBILITY_KEY = 'dwh-obsidian-visible';

export function getInitialObsidianVisibility(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = localStorage.getItem(VISIBILITY_KEY);
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch {
    // Ignore
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function saveObsidianVisibility(visible: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(VISIBILITY_KEY, visible ? 'on' : 'off');
  } catch {
    // Ignore
  }
}

export function getDeviceSimulationProfile(): {
  scale: number;
  targetFps: number;
} {
  if (typeof window === 'undefined') {
    return { scale: 1, targetFps: 60 };
  }
  const isMobile = window.innerWidth <= 768;
  const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  return {
    scale: isMobile ? 0.96 : 1.58, // ~65px mobile, ~110px desktop
    targetFps: isMobile || lowCores ? 30 : 60,
  };
}
