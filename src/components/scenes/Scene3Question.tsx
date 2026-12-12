"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { toBengaliNumber } from "../SceneNav";
import { EyebrowPill, PrimaryCtaButton, SceneShell, WhiteBowDivider } from "../ScenePrimitives";

interface Scene3QuestionProps {
  onNext: () => void;
}

export function Scene3Question({ onNext }: Scene3QuestionProps) {
  const reducedMotion = useReducedMotion();
  const { appreciation } = birthdayConfig.scenes;
  const totalLines = appreciation.lines.length;

  const [visibleCount, setVisibleCount] = useState(reducedMotion ? totalLines : 1);

  useEffect(() => {
    if (reducedMotion) {
      setVisibleCount(totalLines);
      return;
    }

    setVisibleCount(1);
    const intervalId = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= totalLines) {
          window.clearInterval(intervalId);
          return prev;
        }
        return prev + 1;
      });
    }, 900);

    return () => window.clearInterval(intervalId);
  }, [reducedMotion, totalLines]);

  return (
    <SceneShell maxWidth="lg">
      <div className="w-full">
        <div className="text-center">
          <div className="mb-4 flex justify-center">
            <EyebrowPill text={appreciation.eyebrow} />
          </div>

          <h2 className="font-bn-display text-2xl leading-snug font-bold text-[#332712] sm:text-4xl">
            {appreciation.heading}
          </h2>

          <WhiteBowDivider />
        </div>

        {/* Cute butter-yellow appreciation cards */}
        <ol className="mt-6 space-y-3.5">
          {appreciation.lines.map((line, index) => {
            const isShown = index < visibleCount;
            return (
              <motion.li
                key={index}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={isShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="butter-card flex items-baseline gap-3.5 rounded-3xl px-5 py-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#8A6D29] shadow-2xs">
                  {toBengaliNumber(index + 1)}
                </span>
                <p className="text-base leading-relaxed font-medium text-[#332712] sm:text-lg">
                  {line}
                </p>
              </motion.li>
            );
          })}
        </ol>

        <div className="mt-8 flex justify-center">
          <PrimaryCtaButton label={appreciation.nextLabel} onClick={onNext} />
        </div>
      </div>
    </SceneShell>
  );
}
