"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { fireEditorialConfetti } from "@/lib/confetti";
import { toBengaliNumber } from "../SceneNav";
import { EyebrowPill, PrimaryCtaButton, SceneShell } from "../ScenePrimitives";

interface Scene4ReasonsProps {
  onNext: () => void;
}

export function Scene4Reasons({ onNext }: Scene4ReasonsProps) {
  const reducedMotion = useReducedMotion();
  const { wishes } = birthdayConfig.scenes;
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const handleReveal = (id: number) => {
    setRevealedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === wishes.items.length) {
        fireEditorialConfetti();
      }
      return next;
    });
  };

  const revealAll = () => {
    setRevealedIds(wishes.items.map((w) => w.id));
    fireEditorialConfetti();
  };

  const allRevealed = revealedIds.length === wishes.items.length;

  return (
    <SceneShell maxWidth="lg">
      <div className="w-full text-center">
        <div className="mb-4 flex justify-center">
          <EyebrowPill text={wishes.eyebrow} />
        </div>

        <h2 className="font-bn-display text-2xl leading-snug font-bold text-[#332712] sm:text-4xl">
          {wishes.heading}
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-base leading-relaxed text-[#6C5933]">
          {wishes.subheading}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#6C5933]">
          <span className="rounded-full bg-white/90 px-3.5 py-1 border border-[#E8C66A]/55">
            {toBengaliNumber(revealedIds.length)} / {toBengaliNumber(wishes.items.length)} খোলা হয়েছে
          </span>
          {!allRevealed && (
            <button
              type="button"
              onClick={revealAll}
              className="border-b border-[#E8C66A] pb-0.5 text-[#332712] hover:text-[#6C5933] cursor-pointer"
            >
              {wishes.revealAllLabel}
            </button>
          )}
        </div>

        {/* 5 cute butter-yellow and white wish cards */}
        <div className="mt-6 space-y-3.5 text-left">
          {wishes.items.map((wish, idx) => {
            const isOpen = revealedIds.includes(wish.id);
            return (
              <motion.button
                key={wish.id}
                type="button"
                onClick={() => handleReveal(wish.id)}
                aria-expanded={isOpen}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : idx * 0.06, duration: 0.45 }}
                className={`w-full rounded-3xl px-5 py-4 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66A] ${
                  isOpen ? "dreamy-card" : "butter-card hover:bg-[#FFF0B8]/80"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#8A6D29] shadow-2xs">
                      {toBengaliNumber(wish.id)}
                    </span>
                    <span className="font-bn-display text-base font-semibold text-[#332712]">
                      {wish.title}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6C5933]">
                    {!isOpen && <Sparkles className="h-3 w-3 text-[#D8AE3B]" aria-hidden="true" />}
                    {isOpen ? "খোলা হয়েছে" : "খুলে দেখো"}
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 10 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden pl-10 text-base leading-relaxed text-[#332712] sm:text-lg"
                    >
                      {wish.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3.5">
          {allRevealed && (
            <p className="font-bn-serif text-lg text-[#6C5933]">
              {wishes.allRevealedNote}
            </p>
          )}
          <PrimaryCtaButton label={wishes.nextLabel} onClick={onNext} />
        </div>
      </div>
    </SceneShell>
  );
}
