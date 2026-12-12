"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday.config";
import { fireEditorialConfetti } from "@/lib/confetti";
import { EyebrowPill, PrimaryCtaButton, WhiteBowDivider } from "../ScenePrimitives";

interface Scene1WelcomeProps {
  onStart: () => void;
}

function FloralCornerAccent({ className = "" }: { className?: string }) {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="3.6" fill="#F8DF83" />
      <ellipse cx="18" cy="9.5" rx="3.2" ry="5" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="0.9" />
      <ellipse cx="18" cy="26.5" rx="3.2" ry="5" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="0.9" />
      <ellipse cx="9.5" cy="18" rx="5" ry="3.2" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="0.9" />
      <ellipse cx="26.5" cy="18" rx="5" ry="3.2" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="0.9" />
      <circle cx="18" cy="18" r="2" fill="#FFFFFF" />
    </svg>
  );
}

function LittleWhiteBow({ className = "" }: { className?: string }) {
  return (
    <svg width="28" height="18" viewBox="0 0 28 18" fill="none" className={className} aria-hidden="true">
      <path d="M14 9C9 2 2 2 2 9C2 16 9 14 14 9Z" fill="#FFFFFF" stroke="#E8C66A" strokeWidth="1.2" />
      <path d="M14 9C19 2 26 2 26 9C26 16 19 14 14 9Z" fill="#FFFFFF" stroke="#E8C66A" strokeWidth="1.2" />
      <path d="M13 11L9 17M15 11L19 17" stroke="#E8C66A" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="14" cy="9" r="2.4" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="1" />
    </svg>
  );
}

const HERO_PETALS = [
  { left: "10%", delay: 0.2, duration: 5.2, drift: 14 },
  { left: "26%", delay: 1.4, duration: 5.8, drift: -12 },
  { left: "74%", delay: 0.8, duration: 5.4, drift: 12 },
  { left: "88%", delay: 1.9, duration: 6.0, drift: -14 },
];

export function Scene1Welcome({ onStart }: Scene1WelcomeProps) {
  const reducedMotion = useReducedMotion();
  const { editorialAssets, scenes } = birthdayConfig;
  const { hero } = scenes;

  const handleOpen = () => {
    fireEditorialConfetti();
    onStart();
  };

  return (
    <motion.section
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col items-center justify-center overflow-hidden px-4 py-7 text-center sm:px-8 sm:py-10"
    >
      {/* 1. Soft glowing dreamy golden background halo */}
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? { opacity: 0.85 } : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="pointer-events-none absolute top-14 h-80 w-80 rounded-full bg-gradient-to-b from-[#FFF0B8]/90 via-[#F8DF83]/50 to-transparent blur-3xl sm:h-[26rem] sm:w-[26rem]"
      />

      {/* 3. Gently floating tiny rose petals */}
      {!reducedMotion && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden" aria-hidden="true">
          {HERO_PETALS.map((petal, idx) => (
            <motion.div
              key={idx}
              style={{ left: petal.left, top: "-10px" }}
              animate={{
                y: [0, 290],
                x: [0, petal.drift, 0],
                rotate: [0, idx % 2 === 0 ? 120 : -120],
                opacity: [0, 0.85, 0],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute h-4 w-3 rounded-[72%_28%_66%_34%/62%_38%_62%_38%] bg-gradient-to-br from-[#FFF0B8] via-[#F8DF83] to-[#E8C66A]"
            />
          ))}
        </div>
      )}

      {/* Top date pill */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-4 flex justify-center"
      >
        <EyebrowPill text={hero.dateBadge} />
      </motion.div>

      {/* 2. Large, central, visually striking yellow rose bouquet with fade + gentle zoom + cute corners */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: reducedMotion ? 0 : 0.15, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[335px] sm:max-w-[390px]"
      >
        {/* Warm golden sun-aura right behind the bouquet frame */}
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-[#FFF0B8]/75 via-white/80 to-[#F8DF83]/60 blur-lg"
        />

        {/* Cute floral corners & white bow accent */}
        <FloralCornerAccent className="pointer-events-none absolute -top-3.5 -left-3.5 z-20 drop-shadow-xs" />
        <FloralCornerAccent className="pointer-events-none absolute -bottom-3.5 -right-3.5 z-20 drop-shadow-xs" />
        <LittleWhiteBow className="pointer-events-none absolute -top-2.5 right-6 z-20 drop-shadow-xs" />

        <div className="photo-frame-shadow relative overflow-hidden rounded-[2rem] border border-[#E8C66A]/60 bg-white p-2.5 sm:p-3">
          <div className="aspect-[3/3.65] w-full overflow-hidden rounded-[1.5rem] bg-[#FFFDF6]">
            <motion.img
              src={editorialAssets.openingBouquet}
              alt="সাদা ও হালকা হলুদ কাগজ এবং সাদা সাটিন বো দিয়ে সাজানো তাজা হলুদ গোলাপের তোড়া"
              initial={reducedMotion ? { scale: 1 } : { scale: 1.0 }}
              animate={reducedMotion ? { scale: 1 } : { scale: 1.06 }}
              transition={{ duration: 11, ease: "easeOut" }}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </motion.div>

      {/* 4. Bengali heading appears with a cute animation */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.4, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-6 w-full"
      >
        <h1 className="font-bn-display text-2xl leading-[1.35] font-bold text-[#332712] sm:text-4xl">
          {hero.headline}
        </h1>

        <WhiteBowDivider />

        <p className="font-bn-serif text-xl font-medium text-[#6C5933] sm:text-2xl">
          {hero.subQuestion}
        </p>
      </motion.div>

      {/* 5. Start button appears with a subtle glowing effect */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reducedMotion ? 0 : 0.65, duration: 0.6 }}
        className="relative z-10 mt-5 flex w-full flex-col items-center gap-2.5"
      >
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  boxShadow: [
                    "0 0 0 0 rgba(248, 223, 131, 0.45)",
                    "0 0 26px 6px rgba(248, 223, 131, 0.65)",
                    "0 0 0 0 rgba(248, 223, 131, 0.45)",
                  ],
                }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-full max-w-xs rounded-full"
        >
          <PrimaryCtaButton
            label={hero.ctaLabel}
            onClick={handleOpen}
            showArrow={false}
            className="w-full py-3.5 text-base sm:text-lg"
          />
        </motion.div>

        <span className="inline-flex items-center gap-1.5 text-xs text-[#938057]">
          <Sparkles className="h-3.5 w-3.5 text-[#D8AE3B]" aria-hidden="true" />
          {hero.musicHint}
        </span>
      </motion.div>
    </motion.section>
  );
}
