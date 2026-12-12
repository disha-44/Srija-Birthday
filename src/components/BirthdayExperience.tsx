"use client";

import { AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { AmbientBackdrop } from "./AmbientBackdrop";
import { MusicPlayer } from "./MusicPlayer";
import { SceneNav } from "./SceneNav";
import { Scene1Welcome } from "./scenes/Scene1Welcome";
import { Scene2Intro } from "./scenes/Scene2Intro";
import { Scene3Question } from "./scenes/Scene3Question";
import { Scene4Reasons } from "./scenes/Scene4Reasons";
import { Scene5Memories } from "./scenes/Scene5Memories";
import { Scene6Cake } from "./scenes/Scene6Cake";
import { Scene7Gift } from "./scenes/Scene7Gift";
import { Scene8Letter } from "./scenes/Scene8Letter";
import { Scene9Final } from "./scenes/Scene9Final";

export function BirthdayExperience() {
  const reducedMotion = useReducedMotion();
  const [currentScene, setCurrentScene] = useState(0);
  const [maxUnlockedScene, setMaxUnlockedScene] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const sceneTitles = birthdayConfig.navigation.sceneTitles;
  const { colors } = birthdayConfig.theme;

  const themeVars = {
    "--bg-butter": colors.butter,
    "--bg-sunshine": colors.sunshine,
    "--bg-ivory": colors.ivory,
    "--bg-white": colors.white,
    "--accent-gold": colors.gold,
    "--bg-cream": colors.cream,
    "--ink-primary": colors.ink,
    "--ink-secondary": colors.inkSoft,
  } as CSSProperties;

  const goToScene = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(sceneTitles.length - 1, nextIndex));
      setCurrentScene(clamped);
      setMaxUnlockedScene((prev) => Math.max(prev, clamped));
    },
    [sceneTitles.length]
  );

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [currentScene, reducedMotion]);

  const handleStartFromWelcome = () => {
    setHasStarted(true);
    setIsMusicPlaying(true);
    goToScene(1);
  };

  const handleBack = () => {
    if (currentScene > 0) {
      setCurrentScene((prev) => prev - 1);
    }
  };

  const handleReplay = () => {
    setCurrentScene(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main
        style={themeVars}
        className="relative min-h-[100dvh] w-full overflow-x-hidden text-[var(--ink-primary)]"
      >
        <AmbientBackdrop />

        <SceneNav
          currentScene={currentScene}
          totalScenes={sceneTitles.length}
          maxUnlockedScene={maxUnlockedScene}
          sceneTitles={sceneTitles}
          onBack={handleBack}
          onJump={(idx) => setCurrentScene(idx)}
        />

        <AnimatePresence mode="wait">
          {currentScene === 0 && (
            <Scene1Welcome key="scene-1" onStart={handleStartFromWelcome} />
          )}
          {currentScene === 1 && (
            <Scene2Intro key="scene-2" onNext={() => goToScene(2)} />
          )}
          {currentScene === 2 && (
            <Scene3Question key="scene-3" onNext={() => goToScene(3)} />
          )}
          {currentScene === 3 && (
            <Scene4Reasons key="scene-4" onNext={() => goToScene(4)} />
          )}
          {currentScene === 4 && (
            <Scene5Memories key="scene-5" onNext={() => goToScene(5)} />
          )}
          {currentScene === 5 && (
            <Scene6Cake key="scene-6" onNext={() => goToScene(6)} />
          )}
          {currentScene === 6 && (
            <Scene7Gift key="scene-7" onNext={() => goToScene(7)} />
          )}
          {currentScene === 7 && (
            <Scene8Letter key="scene-8" onNext={() => goToScene(8)} />
          )}
          {currentScene === 8 && (
            <Scene9Final key="scene-9" onReplay={handleReplay} />
          )}
        </AnimatePresence>

        <MusicPlayer
          hasStarted={hasStarted}
          isPlaying={isMusicPlaying}
          onTogglePlay={() => setIsMusicPlaying((p) => !p)}
        />
      </main>
    </MotionConfig>
  );
}
