"use client";

import { ArrowLeft } from "lucide-react";
import { birthdayConfig } from "@/config/birthday.config";

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengaliNumber(value: number): string {
  return String(value)
    .split("")
    .map((ch) => BENGALI_DIGITS[Number(ch)] ?? ch)
    .join("");
}

interface SceneNavProps {
  currentScene: number;
  totalScenes: number;
  maxUnlockedScene: number;
  sceneTitles: string[];
  onBack: () => void;
  onJump: (sceneIndex: number) => void;
}

export function SceneNav({
  currentScene,
  totalScenes,
  maxUnlockedScene,
  sceneTitles,
  onBack,
  onJump,
}: SceneNavProps) {
  if (currentScene === 0) return null;

  return (
    <header className="fixed top-3 left-0 right-0 z-30 flex justify-center px-4 sm:top-5">
      <nav
        aria-label="অধ্যায়ের অগ্রগতি"
        className="flex items-center gap-2.5 rounded-full border border-[#E8C66A]/55 bg-white/90 px-3 py-1.5 backdrop-blur-md shadow-[0_8px_24px_-12px_rgba(148,118,44,0.22)] sm:gap-3.5 sm:px-4"
      >
        <button
          type="button"
          onClick={onBack}
          aria-label={birthdayConfig.navigation.backLabel}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#6C5933] transition-colors hover:bg-[#FFF0B8]/70 hover:text-[#332712] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66A] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <ol className="flex items-center gap-1.5" aria-label="সব পাতা">
          {Array.from({ length: totalScenes }).map((_, idx) => {
            const isCurrent = idx === currentScene;
            const isUnlocked = idx <= maxUnlockedScene;
            const title = sceneTitles[idx] ?? "";
            return (
              <li key={idx}>
                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && onJump(idx)}
                  aria-label={`${birthdayConfig.navigation.chapterPrefix} ${toBengaliNumber(idx + 1)}: ${title}`}
                  aria-current={isCurrent ? "step" : undefined}
                  title={isUnlocked ? title : undefined}
                  className={`block rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66A] ${
                    isCurrent
                      ? "h-2 w-6 bg-[#E8C66A]"
                      : isUnlocked
                        ? "h-2 w-2 bg-[#FFF0B8] ring-1 ring-[#E8C66A]/70 hover:bg-[#F8DF83] cursor-pointer"
                        : "h-1.5 w-1.5 bg-[#F7F0DD] cursor-not-allowed"
                  }`}
                />
              </li>
            );
          })}
        </ol>

        <span className="pl-1 text-xs font-medium text-[#6C5933]">
          {toBengaliNumber(currentScene + 1)}/{toBengaliNumber(totalScenes)}
        </span>
      </nav>
    </header>
  );
}
