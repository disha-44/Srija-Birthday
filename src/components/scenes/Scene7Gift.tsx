"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { fireEditorialConfetti } from "@/lib/confetti";
import { EyebrowPill, PrimaryCtaButton, SceneShell, WhiteBowDivider } from "../ScenePrimitives";

interface Scene7GiftProps {
  onNext: () => void;
}

export function Scene7Gift({ onNext }: Scene7GiftProps) {
  const reducedMotion = useReducedMotion();
  const { editorialAssets, scenes } = birthdayConfig;
  const { gift } = scenes;

  const [isOpened, setIsOpened] = useState(false);

  const handleOpenGift = () => {
    if (isOpened) return;
    setIsOpened(true);
    fireEditorialConfetti();
  };

  return (
    <SceneShell maxWidth="lg">
      <div className="w-full text-center">
        <div className="mb-4 flex justify-center">
          <EyebrowPill text={gift.eyebrow} />
        </div>

        <h2 className="font-bn-display text-2xl leading-snug font-bold text-[#332712] sm:text-4xl">
          {gift.heading}
        </h2>

        <WhiteBowDivider />

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="gift-closed"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="mt-6 flex flex-col items-center"
            >
              <button
                type="button"
                onClick={handleOpenGift}
                aria-label={gift.openButtonLabel}
                className="photo-frame-shadow group mx-auto w-full max-w-sm overflow-hidden rounded-3xl bg-white p-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C66A]"
              >
                <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#FFFDF6]">
                  <img
                    src={editorialAssets.giftClosed}
                    alt="হলুদ সাটিন রিবনে বাঁধা আইভরি উপহারের বাক্স ও একটি হলুদ গোলাপ"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </button>

              <p className="mt-4 text-sm text-[#6C5933]">{gift.closedPrompt}</p>

              <div className="mt-5">
                <PrimaryCtaButton
                  label={gift.openButtonLabel}
                  onClick={handleOpenGift}
                  showArrow={false}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="gift-opened"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-col items-center"
            >
              <div className="photo-frame-shadow mx-auto w-full max-w-md overflow-hidden rounded-3xl bg-white p-3">
                <div className="aspect-[4/3.4] w-full overflow-hidden rounded-2xl bg-[#FFFDF6]">
                  <motion.img
                    src={editorialAssets.giftBouquet}
                    alt="খোলা আইভরি বাক্সের ভেতরে তাজা হলুদ গোলাপের তোড়া ও সাদা সিল্ক রিবন"
                    initial={reducedMotion ? { scale: 1 } : { scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="butter-card mt-6 w-full max-w-md rounded-3xl p-5 text-center sm:p-6">
                <h3 className="font-bn-serif text-xl font-semibold text-[#332712] sm:text-2xl">
                  {gift.revealTitle}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#6C5933] sm:text-lg">
                  {gift.revealMessage}
                </p>

                <div className="mt-6 flex justify-center">
                  <PrimaryCtaButton label={gift.nextLabel} onClick={onNext} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SceneShell>
  );
}
