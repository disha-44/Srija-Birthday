"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { fireEditorialConfetti } from "@/lib/confetti";
import { EyebrowPill, PrimaryCtaButton, SceneShell, WhiteBowDivider } from "../ScenePrimitives";

interface Scene6CakeProps {
  onNext: () => void;
}

const FALLING_PETALS = ["18%", "34%", "52%", "68%", "84%"];

export function Scene6Cake({ onNext }: Scene6CakeProps) {
  const reducedMotion = useReducedMotion();
  const { editorialAssets, scenes } = birthdayConfig;
  const { cake } = scenes;

  const [isBlownOut, setIsBlownOut] = useState(false);

  const handleBlowOut = () => {
    if (isBlownOut) return;
    setIsBlownOut(true);
    fireEditorialConfetti();
  };

  return (
    <SceneShell maxWidth="lg">
      <div className="w-full text-center">
        <div className="mb-3 flex justify-center">
          <EyebrowPill text={cake.eyebrow} />
        </div>

        <h2 className="font-bn-display text-2xl leading-snug font-bold text-[#332712] sm:text-4xl">
          {cake.heading}
        </h2>
        <WhiteBowDivider />
        <p className="mx-auto max-w-md text-base leading-relaxed text-[#6C5933]">
          {cake.instruction}
        </p>

        {/* White buttercream cake with realistic yellow roses: seamless lit -> blown-out transition */}
        <div className="photo-frame-shadow relative mx-auto mt-5 w-full max-w-[300px] overflow-hidden rounded-3xl bg-white p-2.5 sm:max-w-[330px] sm:p-3">
          <div className="relative aspect-[3/3.45] w-full overflow-hidden rounded-2xl bg-[#FFFDF6]">
            {/* Base lit cake image */}
            <img
              src={editorialAssets.cakeLit}
              alt="হলুদ গোলাপ ও জ্বলন্ত মোমবাতি সাজানো সাদা বাটারক্রিম জন্মদিনের কেক"
              className="h-full w-full object-cover object-center"
            />

            {/* Preloaded extinguished-candles image layered cleanly on top */}
            <motion.img
              src={editorialAssets.cakeBlown}
              alt="মোমবাতি নেভানো অবস্থায় হলুদ গোলাপ সাজানো সাদা বাটারক্রিম জন্মদিনের কেক"
              initial={false}
              animate={{ opacity: isBlownOut ? 1 : 0 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Warm candlelight glow ONLY while candles are lit */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: isBlownOut ? 0 : 0.65 }}
              transition={{ duration: 0.4 }}
              className="pointer-events-none absolute inset-x-0 top-6 h-32"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 45%, rgba(255, 240, 184, 0.48) 0%, rgba(255, 253, 246, 0) 68%)",
              }}
            />

            {/* Gentle falling butter-yellow rose petals after blowing out */}
            <AnimatePresence>
              {isBlownOut && !reducedMotion && (
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  {FALLING_PETALS.map((leftPos, idx) => (
                    <motion.div
                      key={`petal-${idx}`}
                      initial={{ y: -10, opacity: 0, rotate: 0 }}
                      animate={{
                        y: [0, 260],
                        x: [0, idx % 2 === 0 ? 16 : -16],
                        opacity: [0, 0.82, 0],
                        rotate: [0, idx % 2 === 0 ? 110 : -110],
                      }}
                      transition={{ duration: 3.2, delay: idx * 0.22, repeat: Infinity, repeatDelay: 1.4 }}
                      style={{ left: leftPos, top: "4%" }}
                      className="absolute h-4 w-3 rounded-[72%_28%_66%_34%/62%_38%_62%_38%] bg-gradient-to-br from-[#FFF0B8] via-[#F8DF83] to-[#E8C66A]"
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6">
          {!isBlownOut ? (
            <PrimaryCtaButton
              label={cake.blowButtonLabel}
              onClick={handleBlowOut}
              showArrow={false}
            />
          ) : (
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="butter-card mx-auto max-w-md rounded-3xl p-5 text-center"
            >
              <p className="font-bn-display text-2xl font-bold text-[#332712]">
                {cake.wishGrantedText}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#6C5933] sm:text-base">
                {cake.wishGrantedSubtext}
              </p>

              <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <PrimaryCtaButton
                  label={cake.relightLabel}
                  onClick={() => setIsBlownOut(false)}
                  showArrow={false}
                  variant="outline"
                />
                <PrimaryCtaButton label={cake.nextLabel} onClick={onNext} />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </SceneShell>
  );
}
