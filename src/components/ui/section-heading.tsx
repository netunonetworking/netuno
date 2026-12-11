"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { RevealLines } from "@/components/ui/text-reveal";

export type SectionHeadingProps = {
  overline?: ReactNode;
  /** Uma entrada por linha do título. */
  title: readonly ReactNode[];
  sub?: ReactNode;
  align?: "center" | "left";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  overline,
  title,
  sub,
  align = "center",
  className = "",
  titleClassName = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div className={`${isCentered ? "mx-auto max-w-[820px] text-center" : "max-w-[640px]"} ${className}`}>
      {overline && (
        <Reveal as="p" className="eyebrow mb-5">
          {overline}
        </Reveal>
      )}
      <RevealLines lines={title} className={`h2-display ${titleClassName}`} />
      {sub && (
        <Reveal
          as="p"
          delay={200}
          className={`mt-5 text-[17px] leading-relaxed text-ink-muted ${isCentered ? "mx-auto max-w-[600px]" : ""}`}
        >
          {sub}
        </Reveal>
      )}
    </div>
  );
}
