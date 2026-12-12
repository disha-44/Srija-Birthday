"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { fireEditorialConfetti, fireGentleCelebration } from "@/lib/confetti";
import { EyebrowPill, PrimaryCtaButton, SceneShell, WhiteBowDivider } from "../ScenePrimitives";

interface Scene9FinalProps {
  onReplay: () => void;
}

export function Scene9Final({ onReplay }: Scene9FinalProps) {
  const reducedMotion = useReducedMotion();
  const { editorialAssets, scenes } = birthdayConfig;
  const { final } = scenes;

  useEffect(() => {
    const cancel = fireGentleCelebration();
    return () => cancel();
  }, []);

  return (
    <SceneShell maxWidth="xl">
      {/* Warm sunlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 h-80 w-80 rounded-full bg-[#F8DF83]/35 blur-3xl"
      />

      <div className="relative w-full text-center">
        <div className="mb-5 flex justify-center">
          <EyebrowPill text={final.eyebrow} />
        </div>

        {/* Diptych of Srija's portrait & fresh yellow rose bouquet */}
        <div className="mx-auto grid max-w-xl grid-cols-1 items-center gap-5 sm:grid-cols-2">
          <motion.figure
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="photo-frame-shadow rounded-2xl bg-white p-3 pb-4"
          >
            <div className="aspect-[4/4.8] w-full overflow-hidden rounded-xl bg-[#FFFDF6]">
              <img
                src={final.featuredPhotoSrc}
                alt={final.featuredPhotoAlt}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 font-bn-serif text-lg font-medium text-[#332712]">
              {final.featuredPhotoCaption}
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: reducedMotion ? 0 : 0.12 }}
            className="photo-frame-shadow rounded-2xl bg-white p-3 pb-4"
          >
            <div className="aspect-[4/4.8] w-full overflow-hidden rounded-xl bg-[#FFFDF6]">
              <img
                src={editorialAssets.openingBouquet}
                alt="সাদা কাগজ ও সাদা সাটিন রিবনে বাঁধা তাজা হলুদ গোলাপের তোড়া"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 font-bn-serif text-lg font-medium text-[#6C5933]">
              শুভেচ্ছা ও ভালোবাসার হলুদ গোলাপ
            </figcaption>
          </motion.figure>
        </div>

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.25 }}
          className="dreamy-card mx-auto mt-8 max-w-lg rounded-3xl px-6 py-7 sm:px-8"
        >
          <p className="font-bn-display text-xl leading-relaxed font-bold text-[#332712] sm:text-2xl">
            {final.lineOne}
          </p>

          <WhiteBowDivider />

          <p className="text-base leading-relaxed text-[#6C5933] sm:text-lg">
            {final.lineTwo}
          </p>

          <p className="font-bn-serif mt-5 text-2xl font-semibold text-[#8A6B1E] sm:text-3xl">
            {final.closingGreeting}
          </p>
        </motion.div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PrimaryCtaButton
            label={final.celebrateAgainLabel}
            onClick={() => fireEditorialConfetti()}
            showArrow={false}
          />

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#E8C66A]/70 bg-white px-6 py-2.5 text-sm sm:text-base font-medium text-[#6C5933] transition-colors hover:bg-[#FFF0B8]/40 hover:text-[#332712] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66A]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{final.replayLabel}</span>
          </button>
        </div>
      </div>
    </SceneShell>
  );
}
