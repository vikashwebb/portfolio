// Shared motion language for the Dark Studio "Live Build" theme.
// Centralize springs, curves, and durations so the whole site moves as one.

export const springs = {
  // Hero reveal — heavy, confident
  hero: { type: 'spring', mass: 1.2, stiffness: 170, damping: 22 },
  // Cursor glow — slow, weighty follow
  cursor: { type: 'spring', mass: 0.6, stiffness: 90, damping: 12 },
  // Small UI feedback — quick, tactile
  tactile: { type: 'spring', mass: 0.8, stiffness: 400, damping: 30 },
};

export const curves = {
  decelerate: [0.22, 1, 0.36, 1],
  quartOut: [0.165, 0.84, 0.44, 1],
};

export const durations = {
  fast: 150,
  med: 300,
  slow: 600,
  boot: 1400,
};

// Scroll-reveal variant presets (transform/opacity/clip-path only)
export const reveals = {
  // Heavy clip-path wipe up (used on hero + major sections)
  wipe: {
    initial: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
    inView: {
      opacity: 1,
      clipPath: 'inset(0 0 0% 0)',
      transition: { duration: 0.9, ease: curves.quartOut },
    },
  },
  // Gentle rise — secondary elements
  rise: {
    initial: { opacity: 0, y: 24 },
    inView: { opacity: 1, y: 0, transition: { duration: 0.6, ease: curves.decelerate } },
  },
  // Line-in — for the file-path section headers
  line: {
    initial: { opacity: 0, x: -12 },
    inView: { opacity: 1, x: 0, transition: { duration: 0.4, ease: curves.decelerate } },
  },
};

// Small helper: per-index stagger with a touch of jitter so it never reads mechanical.
export function stagger(i, base = 0.05, jitter = 0.015) {
  return i * base + (Math.random() - 0.5) * jitter * 2;
}

// Detect coarse pointer (touch) — disables cursor-follow effects.
export function isCoarsePointer() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(pointer: coarse)').matches;
}

// Respect reduced motion at the JS level too.
export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
