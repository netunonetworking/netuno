"use client";

import type { CSSProperties, ReactNode } from "react";

export type MarqueeProps = {
  children: ReactNode;
  /** Duração de uma volta completa, em segundos. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  gap?: string;
};

export function Marquee({ children, duration = 40, reverse = false, className = "", gap = "gap-14" }: MarqueeProps) {
  const trackStyle: CSSProperties & Record<"--marquee-dur", string> = {
    "--marquee-dur": `${duration}s`,
  };

  return (
    <div className={`marquee-mask overflow-hidden ${className}`}>
      <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={trackStyle}>
        <div className={`flex shrink-0 items-center ${gap} pr-14`}>{children}</div>
        <div className={`flex shrink-0 items-center ${gap} pr-14`} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
