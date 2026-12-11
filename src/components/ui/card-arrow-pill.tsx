"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";

export type CardArrowPillProps = {
  label?: ReactNode;
};

export function CardArrowPill({ label = "Conhecer" }: CardArrowPillProps) {
  return (
    <span className="sector-btn relative inline-flex h-11 items-center rounded-[9px] border border-ink/12 bg-white px-[13px] text-[15px] font-medium text-brand-night">
      <span className="sector-btn-label overflow-hidden whitespace-nowrap">{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.8} />
    </span>
  );
}
