"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = false,
  onClick,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "relative rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.12)]",
        "dark:border-white/[0.08] dark:bg-white/[0.03]",
        "light:border-gray-200/60 light:bg-white/70",
        hover &&
          "transition-all duration-500 hover:border-white/[0.15] hover:bg-white/[0.06] hover:shadow-[0_16px_48px_rgba(0,0,0,0.2)] hover:-translate-y-1",
        glow &&
          "before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-r before:from-blue-500/10 before:via-purple-500/10 before:to-cyan-500/10 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}
