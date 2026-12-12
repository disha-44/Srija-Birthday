"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { toBengaliNumber } from "../SceneNav";
import { EyebrowPill, PrimaryCtaButton, SceneShell, WhiteBowDivider } from "../ScenePrimitives";

interface Scene5MemoriesProps {
  onNext: () => void;
}

function DelicateCornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="3" fill="#F8DF83" />
      <ellipse cx="14" cy="7.5" rx="2.6" ry="4" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="0.7" />
      <ellipse cx="14" cy="20.5" rx="2.6" ry="4" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="0.7" />
      <ellipse cx="7.5" cy="14" rx="4" ry="2.6" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="0.7" />
      <ellipse cx="20.5" cy="14" rx="4" ry="2.6" fill="#FFF0B8" stroke="#E8C66A" strokeWidth="0.7" />
    </svg>
  );
}

export function Scene5Memories({ onNext }: Scene5MemoriesProps) {
  const reducedMotion = useReducedMotion();
  const { memories } = birthdayConfig.scenes;
  const photos = memories.photos;

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, goPrev, goNext]);

  return (
    <SceneShell maxWidth="xl">
      <div className="w-full">
        <div className="text-center">
          <div className="mb-4 flex justify-center">
            <EyebrowPill text={memories.eyebrow} />
          </div>
          <h2 className="font-bn-display text-2xl font-bold text-[#332712] sm:text-4xl">
            {memories.heading}
          </h2>
          <WhiteBowDivider />
          <p className="mx-auto max-w-md text-base leading-relaxed text-[#6C5933]">
            {memories.subheading}
          </p>
        </div>

        {/* Full-width mobile white photo frames with delicate yellow floral corners */}
        <div className="mt-8 space-y-8 sm:grid sm:grid-cols-2 sm:gap-7 sm:space-y-0">
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="photo-frame-shadow relative w-full rounded-2xl bg-white p-3 pb-4"
            >
              <DelicateCornerFlourish className="pointer-events-none absolute -top-2.5 -right-2.5 z-10" />

              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`${memories.tapToZoomHint}: ${photo.caption}`}
                className="group block w-full overflow-hidden rounded-xl bg-[#FFFDF6] text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66A]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={index < 3 ? "eager" : "lazy"}
                  className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>

              <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
                <p className="font-bn-serif text-base leading-relaxed text-[#332712]">
                  {photo.caption}
                </p>
                <span className="shrink-0 text-xs text-[#938057]">
                  {toBengaliNumber(index + 1)}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <PrimaryCtaButton label={memories.nextLabel} onClick={onNext} />
        </div>
      </div>

      {/* Full-screen photo modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFFDF6]/96 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="dreamy-card relative flex max-h-[94dvh] w-full max-w-xl flex-col rounded-3xl bg-white p-3 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2 px-1">
                <span className="rounded-full bg-[#FFF0B8]/70 px-3 py-0.5 text-xs font-medium text-[#6C5933]">
                  {toBengaliNumber(selectedIndex + 1)} / {toBengaliNumber(photos.length)}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={memories.closeLabel}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FFF0B8]/60 px-3.5 text-xs font-medium text-[#332712] hover:bg-[#F8DF83] cursor-pointer"
                >
                  <span>{memories.closeLabel}</span>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#FFFDF6]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="max-h-[66dvh] w-auto max-w-full object-contain"
                />
              </div>

              <p className="mt-3 px-1 text-center font-bn-serif text-lg text-[#332712]">
                {selectedPhoto.caption}
              </p>

              {photos.length > 1 && (
                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E8C66A]/65 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#332712] hover:bg-[#FFF0B8]/40 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{memories.prevLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#E8C66A] bg-[#FFF0B8] px-4 py-2 text-xs sm:text-sm font-medium text-[#332712] hover:bg-[#F8DF83] cursor-pointer"
                  >
                    <span>{memories.nextPhotoLabel}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SceneShell>
  );
}
