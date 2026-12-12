"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface SceneShellProps {
  children: ReactNode;
  maxWidth?: "md" | "lg" | "xl" | "2xl";
}

const MAX_W_CLASS: Record<NonNullable<SceneShellProps["maxWidth"]>, string> = {
  md: "max-w-md",
  lg: "max-w-xl",
  xl: "max-w-2xl",
  "2xl": "max-w-3xl",
};

export function SceneShell({ children, maxWidth = "lg" }: SceneShellProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 mx-auto flex min-h-[100dvh] w-full ${MAX_W_CLASS[maxWidth]} flex-col items-center justify-center px-5 pt-20 pb-24 sm:px-8 sm:pt-24 sm:pb-24`}
    >
      {children}
    </motion.section>
  );
}

export function EyebrowPill({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C66A]/70 bg-white/95 px-4 py-1 text-xs font-medium text-[#6C5933] shadow-2xs sm:text-sm">
      <Sparkles className="h-3.5 w-3.5 text-[#D8AE3B]" aria-hidden="true" />
      {text}
    </span>
  );
}

export function WhiteBowDivider() {
  return (
    <div className="my-3 flex items-center justify-center gap-2.5" aria-hidden="true">
      <span className="h-[1px] w-10 bg-[#E8C66A]/65" />
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
        <path
          d="M12 7C8 2 2 2 2 7C2 12 8 11 12 7Z"
          fill="#FFFFFF"
          stroke="#E8C66A"
          strokeWidth="1.1"
        />
        <path
          d="M12 7C16 2 22 2 22 7C22 12 16 11 12 7Z"
          fill="#FFFFFF"
          stroke="#E8C66A"
          strokeWidth="1.1"
        />
        <circle cx="12" cy="7" r="2.1" fill="#F8DF83" stroke="#E8C66A" strokeWidth="0.9" />
      </svg>
      <span className="h-[1px] w-10 bg-[#E8C66A]/65" />
    </div>
  );
}

interface PrimaryCtaButtonProps {
  label: string;
  onClick: () => void;
  showArrow?: boolean;
  variant?: "butter" | "outline";
  className?: string;
}

export function PrimaryCtaButton({
  label,
  onClick,
  showArrow = true,
  variant = "butter",
  className = "",
}: PrimaryCtaButtonProps) {
  const styles =
    variant === "butter"
      ? "bg-gradient-to-r from-[#FFF0B8] via-[#F8DF83] to-[#F6E292] text-[#332712] border border-[#E8C66A] hover:brightness-[1.03] shadow-[0_10px_24px_-10px_rgba(180,142,46,0.45)]"
      : "bg-white/95 text-[#332712] border border-[#E8C66A]/70 hover:bg-[#FFF0B8]/40";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-7 py-3 text-sm sm:text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E8C66A] cursor-pointer ${styles} ${className}`}
    >
      <span>{label}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 text-[#6C5933] transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
