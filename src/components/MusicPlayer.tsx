"use client";

import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { birthdayConfig } from "@/config/birthday.config";
import { BuiltInMelodyPlayer } from "@/lib/melodyPlayer";

interface MusicPlayerProps {
  hasStarted: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export function MusicPlayer({ hasStarted, isPlaying, onTogglePlay }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const melodyRef = useRef<BuiltInMelodyPlayer | null>(null);
  const [useFallbackMelody, setUseFallbackMelody] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.5;
    audio.preload = "auto";
    audioRef.current = audio;

    const handleError = () => {
      if (!cancelled && birthdayConfig.music.useBuiltInMelodyFallback) {
        setUseFallbackMelody(true);
      }
    };

    audio.addEventListener("error", handleError);
    audio.src = birthdayConfig.music.audioSrc;

    fetch(birthdayConfig.music.audioSrc, { method: "HEAD" })
      .then((res) => {
        if (!res.ok && !cancelled && birthdayConfig.music.useBuiltInMelodyFallback) {
          setUseFallbackMelody(true);
        }
      })
      .catch(() => {
        if (!cancelled && birthdayConfig.music.useBuiltInMelodyFallback) {
          setUseFallbackMelody(true);
        }
      });

    return () => {
      cancelled = true;
      audio.removeEventListener("error", handleError);
      audio.pause();
      audio.src = "";
      melodyRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const audio = audioRef.current;

    if (useFallbackMelody) {
      audio?.pause();
      if (!melodyRef.current) {
        melodyRef.current = new BuiltInMelodyPlayer();
      }
      if (isPlaying && !isMuted) {
        void melodyRef.current.start();
      } else {
        melodyRef.current.pause();
      }
      return;
    }

    if (audio) {
      audio.muted = isMuted;
      if (isPlaying) {
        audio.play().catch(() => {
          if (birthdayConfig.music.useBuiltInMelodyFallback) {
            setUseFallbackMelody(true);
          }
        });
      } else {
        audio.pause();
      }
    }
  }, [hasStarted, isPlaying, isMuted, useFallbackMelody]);

  if (!hasStarted) {
    return null;
  }

  return (
    <aside
      aria-label="আবহ সঙ্গীত"
      className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
    >
      <div className="flex items-center gap-2 rounded-full border border-[#E8C66A]/65 bg-white/94 px-2.5 py-1.5 backdrop-blur-md shadow-[0_10px_28px_-12px_rgba(148,118,44,0.26)]">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "সুর থামাও" : "সুর চালাও"}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF0B8] text-[#332712] transition-colors hover:bg-[#F8DF83] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66A] cursor-pointer"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[1px]" />}
        </button>

        <div className="flex flex-col pr-1 leading-tight">
          <span className="flex items-center gap-1 text-xs font-medium text-[#332712]">
            <Music className="h-3 w-3 text-[#C29B34]" aria-hidden="true" />
            {birthdayConfig.music.trackTitle}
          </span>
          <span className="text-[11px] text-[#6C5933]">
            {isPlaying ? birthdayConfig.music.playingLabel : birthdayConfig.music.pausedLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsMuted((m) => !m)}
          aria-label={isMuted ? "শব্দ চালু করো" : "শব্দ বন্ধ করো"}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#6C5933] transition-colors hover:bg-[#FFF0B8]/50 hover:text-[#332712] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66A] cursor-pointer"
        >
          {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    </aside>
  );
}
