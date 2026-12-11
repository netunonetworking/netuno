"use client";

import type { HTMLAttributeAnchorTarget, MouseEventHandler, ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { Link, type NavigationState } from "@/lib/router";

export type ButtonSize = "sm" | "md" | "lg";

export const buttonSizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[14px] rounded-[10px] gap-1.5",
  md: "h-12 px-6 text-[15px] rounded-[12px] gap-2",
  lg: "h-14 px-7 text-[16px] rounded-[14px] gap-2",
};

export type ButtonProps = {
  to: string;
  children: ReactNode;
  className?: string;
  size?: ButtonSize;
  arrow?: boolean;
  state?: NavigationState;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  /** Para links externos, por exemplo `"_blank"` com `rel="noreferrer"`. */
  target?: HTMLAttributeAnchorTarget;
  rel?: string;
};

export function PrimaryButton({
  to,
  children,
  className = "",
  size = "md",
  arrow = true,
  state,
  onClick,
  target,
  rel,
}: ButtonProps) {
  return (
    <Link
      to={to}
      state={state}
      onClick={onClick}
      target={target}
      rel={rel}
      className={`btn-grad inline-flex items-center justify-center font-semibold whitespace-nowrap ${buttonSizeClasses[size]} ${className}`}
    >
      <span>{children}</span>
      {arrow && <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2} />}
    </Link>
  );
}

export function OutlineButton({
  to,
  children,
  className = "",
  size = "md",
  arrow = false,
  state,
  onClick,
  target,
  rel,
}: ButtonProps) {
  return (
    <Link
      to={to}
      state={state}
      onClick={onClick}
      target={target}
      rel={rel}
      className={`btn-line inline-flex items-center justify-center font-semibold whitespace-nowrap ${buttonSizeClasses[size]} ${className}`}
    >
      <span className="text-gradient">{children}</span>
      {arrow && <ArrowUpRight className="btn-arrow h-4 w-4 text-brand" strokeWidth={2} />}
    </Link>
  );
}

export function WhiteButton({
  to,
  children,
  className = "",
  size = "md",
  arrow = true,
  state,
  onClick,
  target,
  rel,
}: ButtonProps) {
  return (
    <Link
      to={to}
      state={state}
      onClick={onClick}
      target={target}
      rel={rel}
      className={`group inline-flex items-center justify-center bg-white font-semibold whitespace-nowrap text-ink shadow-[0_12px_30px_-14px_rgba(0,0,0,.45)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${buttonSizeClasses[size]} ${className}`}
    >
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          className="h-4 w-4 text-brand transition-transform duration-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
        />
      )}
    </Link>
  );
}
