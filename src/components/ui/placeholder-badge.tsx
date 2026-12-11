"use client";

import type { ReactNode } from "react";

export type PlaceholderBadgeProps = {
  children?: ReactNode;
  className?: string;
};

export function PlaceholderBadge({ children = "Exemplo", className = "" }: PlaceholderBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-dashed border-sand-4/50 px-2 py-0.5 text-[11px] font-medium text-sand-5 ${className}`}
    >
      {children}
    </span>
  );
}
