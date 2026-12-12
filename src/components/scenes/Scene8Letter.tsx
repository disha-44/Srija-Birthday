"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { EyebrowPill, PrimaryCtaButton, SceneShell, WhiteBowDivider } from "../ScenePrimitives";

interface Scene8LetterProps {
  onNext: () => void;
}

export function Scene8Letter({ onNext }: Scene8LetterProps) {
  const reducedMotion = useReducedMotion();
  const { editorialAssets, scenes } = birthdayConfig;
  const { letter } = scenes;

  const [isOpen, setIsOpen] = useState(false);
  const fullBody = useMemo(() => letter.paragraphs.join("\n\n"), [letter.paragraphs]);
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    if (reducedMotion) {
      setTypedCount(fullBody.length);
      return;
    }

    setTypedCount(0);
    let intervalId: number | undefined;
    const delayTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= fullBody.length) {
            if (intervalId !== undefined) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 2;
        });
      }, 28);
    }, 350);

    return () => {
      window.clearTimeout(delayTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [isOpen, fullBody, reducedMotion]);

  const visibleText = fullBody.slice(0, typedCount);
  const isFinishedTyping = typedCount >= fullBody.length;

  return (
    <SceneShell maxWidth="lg">
      <div className="w-full text-center">
        <div className="mb-4 flex justify-center">
          <EyebrowPill text={letter.eyebrow} />
        </div>

        <h2 className="font-bn-display text-2xl leading-snug font-bold text-[#332712] sm:text-4xl">
          {letter.heading}
        </h2>

        <WhiteBowDivider />

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope-closed"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="mt-6 flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label={letter.sealPrompt}
                className="photo-frame-shadow group mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-white p-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C66A]"
              >
                <div className="aspect-[4/3.1] w-full overflow-hidden rounded-2xl bg-[#FFFDF6]">
                  <img
                    src={editorialAssets.envelopeRose}
                    alt="সোনালি মোমের সিলমোহর দেওয়া সাদা খাম ও পাশে একটি হলুদ গোলাপ"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-3.5 pb-1 text-center">
                  <p className="font-bn-serif text-lg font-semibold text-[#332712]">
                    {letter.envelopeTo}
                  </p>
                  <span className="mt-1 block text-xs text-[#6C5933]">
                    {letter.sealPrompt}
                  </span>
                </div>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="letter-open"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="cream-letter-paper photo-frame-shadow mx-auto mt-6 w-full rounded-3xl border border-[#E8C66A]/65 px-6 py-8 text-left sm:px-10 sm:py-10"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E8C66A]/45 pb-4">
                <span className="font-bn-serif text-2xl font-semibold text-[#332712]">
                  {letter.salutation}
                </span>

                {!isFinishedTyping && (
                  <button
                    type="button"
                    onClick={() => setTypedCount(fullBody.length)}
                    className="rounded-full bg-[#FFF0B8] px-3.5 py-1 text-xs font-medium text-[#332712] hover:bg-[#F8DF83] cursor-pointer"
                  >
                    {letter.readAllLabel}
                  </button>
                )}
              </div>

              <div className="font-bn-serif min-h-[240px] whitespace-pre-line text-lg leading-[1.95] text-[#332712] sm:text-xl sm:leading-[1.95]">
                {visibleText}
                {!isFinishedTyping && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-5 w-[1.5px] animate-pulse bg-[#E8C66A] align-middle"
                  />
                )}
              </div>

              {isFinishedTyping && (
                <motion.div
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-7 border-t border-[#E8C66A]/45 pt-5 text-right"
                >
                  <p className="text-sm text-[#6C5933]">{letter.closing}</p>
                  <p className="font-bn-serif mt-1 text-xl font-semibold text-[#332712]">
                    {letter.signature}
                  </p>
                </motion.div>
              )}

              <div className="mt-8 flex justify-center">
                <PrimaryCtaButton label={letter.nextLabel} onClick={onNext} />
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </SceneShell>
  );
}
