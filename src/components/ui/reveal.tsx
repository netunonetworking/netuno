"use client";

import { Children, createElement, type CSSProperties, type HTMLElementType, type ReactNode } from "react";
import { useInView } from "@/lib/hooks";

export type RevealVariant = "up" | "fade" | "scale";

export type RevealProps = {
  as?: HTMLElementType;
  className?: string;
  style?: CSSProperties;
  /** Atraso da transição, em milissegundos. */
  delay?: number;
  variant?: RevealVariant;
  children?: ReactNode;
  id?: string;
};

export function Reveal({
  as = "div",
  className = "",
  style,
  delay = 0,
  variant = "up",
  children,
  id,
}: RevealProps) {
  const [ref, isInView] = useInView<HTMLElement>();
  const variantClass = variant === "fade" ? "rv-fade" : variant === "scale" ? "rv-scale" : "rv";

  return createElement(
    as,
    {
      ref,
      id,
      className: `${variantClass} ${isInView ? "is-in" : ""} ${className}`,
      style: {
        ...style,
        transitionDelay: `${delay}ms`,
      },
    },
    children,
  );
}

export type RevealStaggerProps = {
  children?: ReactNode;
  /** Intervalo entre os itens, em milissegundos. */
  step?: number;
  /** Atraso do primeiro item, em milissegundos. */
  start?: number;
  className?: string;
  itemClassName?: string;
  as?: HTMLElementType;
};

export function RevealStagger({
  children,
  step = 100,
  start = 0,
  className = "",
  itemClassName = "",
  as = "div",
}: RevealStaggerProps) {
  const [ref, isInView] = useInView<HTMLElement>();

  return createElement(
    as,
    {
      ref,
      className,
    },
    Children.toArray(children).map((child, index) => (
      <div
        className={`rv ${isInView ? "is-in" : ""} ${itemClassName}`}
        style={{
          transitionDelay: `${start + index * step}ms`,
        }}
        key={index}
      >
        {child}
      </div>
    )),
  );
}

export type RevealDividerProps = {
  children?: ReactNode;
  className?: string;
  dark?: boolean;
};

export function RevealDivider({ children, className = "", dark = false }: RevealDividerProps) {
  const [ref, isInView] = useInView({ threshold: 0.6 });
  const lineColorClass = dark ? "bg-white/15" : "bg-ink/12";

  return (
    <div ref={ref} className={`flex items-center gap-4 ${isInView ? "is-in" : ""} ${className}`}>
      <span className={`divider-line h-px flex-1 origin-left ${lineColorClass}`} />
      {children}
      {children && <span className={`divider-line h-px flex-1 origin-right ${lineColorClass}`} />}
    </div>
  );
}
