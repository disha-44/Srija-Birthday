"use client";

import { motion, useReducedMotion } from "framer-motion";

const TINY_STARS = [
  { id: 1, left: "8%", top: "14%", size: 13, duration: 6.8, delay: 0.2 },
  { id: 2, left: "88%", top: "16%", size: 15, duration: 7.4, delay: 1.0 },
  { id: 3, left: "12%", top: "76%", size: 12, duration: 6.5, delay: 0.7 },
  { id: 4, left: "86%", top: "74%", size: 14, duration: 7.8, delay: 1.5 },
  { id: 5, left: "50%", top: "8%", size: 11, duration: 7.0, delay: 0.5 },
];

const PALE_HEARTS = [
  { id: 1, left: "15%", top: "28%", size: 14, duration: 8.4, delay: 0.3 },
  { id: 2, left: "82%", top: "36%", size: 13, duration: 9.0, delay: 1.4 },
  { id: 3, left: "22%", top: "86%", size: 15, duration: 8.8, delay: 0.9 },
  { id: 4, left: "76%", top: "84%", size: 13, duration: 9.4, delay: 2.1 },
];

const ROSE_PETALS = [
  { id: 1, left: "18%", top: "22%", w: 13, h: 17, duration: 12, delay: 0.4, rotate: 20 },
  { id: 2, left: "79%", top: "28%", w: 14, h: 18, duration: 14, delay: 1.6, rotate: -24 },
  { id: 3, left: "30%", top: "72%", w: 12, h: 15, duration: 13, delay: 0.9, rotate: 30 },
  { id: 4, left: "68%", top: "78%", w: 13, h: 16, duration: 15, delay: 2.2, rotate: -18 },
];

const GLOW_ORBS = [
  { id: 1, left: "26%", top: "18%", size: 8, duration: 5.5, delay: 0.1 },
  { id: 2, left: "72%", top: "22%", size: 7, duration: 6.2, delay: 1.2 },
  { id: 3, left: "10%", top: "54%", size: 9, duration: 5.8, delay: 0.6 },
  { id: 4, left: "91%", top: "52%", size: 8, duration: 6.5, delay: 1.7 },
];

function TinyStar({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#E8C66A" aria-hidden="true">
      <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
    </svg>
  );
}

function PaleHeart({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#F8DF83" stroke="#E8C66A" strokeWidth="1" aria-hidden="true">
      <path d="M12 21s-6.8-4.5-9.2-8.4C1.2 10 2.2 6.2 5.4 5.2c2-.6 4.2.2 5.4 1.9.5.7 1.9.7 2.4 0 1.2-1.7 3.4-2.5 5.4-1.9 3.2 1 4.2 4.8 2.6 7.4C18.8 16.5 12 21 12 21Z" />
    </svg>
  );
}

export function AmbientBackdrop() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Soft cloud-like butter yellow & cream sunlight glows */}
      <div className="absolute -top-24 -left-16 h-72 w-80 rounded-full bg-[#FFF0B8]/65 blur-3xl" />
      <div className="absolute top-1/4 -right-20 h-80 w-80 rounded-full bg-[#F8DF83]/40 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 h-72 w-96 rounded-full bg-white/90 blur-3xl" />

      {/* Tiny golden stars & sparkles */}
      {TINY_STARS.map((star) =>
        reducedMotion ? (
          <div key={`star-${star.id}`} className="absolute opacity-45" style={{ left: star.left, top: star.top }}>
            <TinyStar size={star.size} />
          </div>
        ) : (
          <motion.div
            key={`star-${star.id}`}
            className="absolute"
            style={{ left: star.left, top: star.top }}
            animate={{ opacity: [0.35, 0.85, 0.35], scale: [0.88, 1.15, 0.88] }}
            transition={{ duration: star.duration, delay: star.delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <TinyStar size={star.size} />
          </motion.div>
        )
      )}

      {/* Tiny floating pale-yellow hearts */}
      {!reducedMotion &&
        PALE_HEARTS.map((heart) => (
          <motion.div
            key={`heart-${heart.id}`}
            className="absolute"
            style={{ left: heart.left, top: heart.top }}
            animate={{ y: [-6, 10, -6], rotate: [-8, 8, -8], opacity: [0.38, 0.72, 0.38] }}
            transition={{ duration: heart.duration, delay: heart.delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <PaleHeart size={heart.size} />
          </motion.div>
        ))}

      {/* Soft glowing particles */}
      {!reducedMotion &&
        GLOW_ORBS.map((orb) => (
          <motion.div
            key={`orb-${orb.id}`}
            className="absolute rounded-full bg-[#FFF0B8] shadow-[0_0_12px_rgba(248,223,131,0.9)]"
            style={{ left: orb.left, top: orb.top, width: orb.size, height: orb.size }}
            animate={{ opacity: [0.3, 0.85, 0.3], scale: [0.8, 1.25, 0.8] }}
            transition={{ duration: orb.duration, delay: orb.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

      {/* Floating yellow rose petals */}
      {!reducedMotion &&
        ROSE_PETALS.map((petal) => (
          <motion.div
            key={`petal-${petal.id}`}
            className="absolute rounded-[72%_28%_66%_34%/62%_38%_62%_38%] bg-gradient-to-br from-[#FFF0B8] via-[#F8DF83] to-[#E8C66A]/85 shadow-2xs"
            style={{ left: petal.left, top: petal.top, width: petal.w, height: petal.h }}
            animate={{
              y: [-8, 18, -8],
              x: [-6, 9, -6],
              rotate: [petal.rotate, petal.rotate + 22, petal.rotate],
              opacity: [0.35, 0.68, 0.35],
            }}
            transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
    </div>
  );
}
