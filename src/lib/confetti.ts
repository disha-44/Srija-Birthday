import confetti from "canvas-confetti";

const SOFT_SUNSHINE_PALETTE = [
  "#FFF0B8", // butter yellow
  "#F8DF83", // soft sunshine yellow
  "#E8C66A", // light golden
  "#FFFDF6", // warm ivory
  "#FFFFFF", // pure white
];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function fireEditorialConfetti() {
  if (prefersReducedMotion()) return;

  confetti({
    particleCount: 52,
    spread: 68,
    startVelocity: 24,
    scalar: 0.85,
    gravity: 0.72,
    ticks: 165,
    origin: { y: 0.6 },
    colors: SOFT_SUNSHINE_PALETTE,
    disableForReducedMotion: true,
  });
}

export function fireGentleCelebration(): () => void {
  if (prefersReducedMotion()) return () => {};

  const end = Date.now() + 3600;
  let rafId = 0;
  let lastShot = 0;

  const shoot = (now: number) => {
    if (now - lastShot > 620) {
      lastShot = now;
      confetti({
        particleCount: 24,
        startVelocity: 22,
        spread: 115,
        scalar: 0.82,
        gravity: 0.65,
        ticks: 155,
        zIndex: 50,
        colors: SOFT_SUNSHINE_PALETTE,
        origin: {
          x: 0.2 + Math.random() * 0.6,
          y: 0.25 + Math.random() * 0.3,
        },
        disableForReducedMotion: true,
      });
    }
    if (Date.now() < end) {
      rafId = window.requestAnimationFrame(shoot);
    }
  };

  rafId = window.requestAnimationFrame(shoot);
  return () => window.cancelAnimationFrame(rafId);
}
