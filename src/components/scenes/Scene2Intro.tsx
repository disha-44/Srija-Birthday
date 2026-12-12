"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { EyebrowPill, PrimaryCtaButton, SceneShell, WhiteBowDivider } from "../ScenePrimitives";

interface Scene2IntroProps {
  onNext: () => void;
}

export function Scene2Intro({ onNext }: Scene2IntroProps) {
  const reducedMotion = useReducedMotion();
  const { herName, birthdayDate, editorialAssets, scenes } = birthdayConfig;

  const [typedLength, setTypedLength] = useState(reducedMotion ? herName.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setTypedLength(herName.length);
      return;
    }

    setTypedLength(0);
    let intervalId: number | undefined;
    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setTypedLength((prev) => {
          if (prev >= herName.length) {
            if (intervalId !== undefined) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 170);
    }, 320);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [reducedMotion, herName.length]);

  const typedName = herName.slice(0, typedLength);
  const isDone = typedLength >= herName.length;

  return (
    <SceneShell maxWidth="lg">
      {/* Soft sunshine radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 h-72 w-72 rounded-full bg-[#F8DF83]/35 blur-3xl"
      />

      <div className="dreamy-card relative w-full rounded-[2rem] px-5 py-8 text-center sm:px-9 sm:py-10">
        <div className="mb-5 flex justify-center">
          <EyebrowPill text={`${scenes.welcome.eyebrow} • ${birthdayDate}`} />
        </div>

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="photo-frame-shadow mx-auto mb-6 w-56 overflow-hidden rounded-2xl bg-white p-2 sm:w-64"
        >
          <div className="aspect-[4/4.5] w-full overflow-hidden rounded-xl bg-[#FFFDF6]">
            <motion.img
              src={editorialAssets.botanicalBouquet}
              alt="সাদা সিল্ক রিবনে বাঁধা তাজা হলুদ গোলাপের তোড়া"
              initial={reducedMotion ? { scale: 1 } : { scale: 1.04 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        {/* Typewriter name reveal */}
        <div className="my-1 flex min-h-[3.6rem] items-center justify-center sm:min-h-[4.4rem]">
          <span
            aria-label={herName}
            className="font-bn-serif text-4xl font-semibold text-[#332712] sm:text-5xl"
          >
            {typedName}
          </span>
          {!isDone && (
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-8 w-[2px] animate-pulse bg-[#E8C66A] sm:h-10"
            />
          )}
        </div>

        <WhiteBowDivider />

        <motion.h2
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 0.4, duration: 0.55 }}
          className="font-bn-display mx-auto max-w-md text-2xl leading-snug font-bold text-[#332712] sm:text-3xl"
        >
          {scenes.welcome.greeting}
        </motion.h2>

        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reducedMotion ? 0 : 0.65, duration: 0.55 }}
          className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#6C5933]"
        >
          {scenes.welcome.subtitle}
        </motion.p>

        <div className="mt-4 flex justify-center text-[#D8AE3B]" aria-hidden="true">
          <Sparkles className="h-4 w-4" />
        </div>

        <div className="mt-6 flex justify-center">
          <PrimaryCtaButton label={scenes.welcome.nextLabel} onClick={onNext} />
        </div>
      </div>
    </SceneShell>
  );
}
