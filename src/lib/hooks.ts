"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export type InViewOptions = {
  /** Fração do elemento que precisa estar visível. */
  threshold?: number;
  rootMargin?: string;
  /** Quando `true`, para de observar na primeira vez que o elemento aparece. */
  once?: boolean;
};

/**
 * Indica se o elemento ligado ao `ref` retornado está na tela.
 * Sem `IntersectionObserver` disponível, considera o elemento visível.
 */
export function useInView<T extends Element = HTMLDivElement>(
  options: InViewOptions = {},
): [RefObject<T | null>, boolean] {
  const { threshold = 0.18, rootMargin = "0px 0px -8% 0px", once = true } = options;
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sem IntersectionObserver, o elemento é exibido logo após montar (o primeiro render precisa bater com o SSR)
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsInView(false);
        }
      },
      {
        threshold,
        rootMargin,
      },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, isInView];
}

export type ScrollProgressOptions = {
  /** Posição na janela (fração da altura) onde o topo do elemento marca progresso 0. */
  start?: number;
  /** Posição na janela (fração da altura) onde o fim do elemento marca progresso 1. */
  end?: number;
};

/**
 * Chama `onProgress` com o progresso (0 a 1) da passagem do elemento pela janela,
 * ao montar e a cada rolagem ou redimensionamento (no máximo uma vez por quadro).
 */
export function useElementScrollProgress(
  elementRef: RefObject<Element | null>,
  onProgress: (progress: number) => void,
  { start = 0.85, end = 0.35 }: ScrollProgressOptions = {},
): void {
  // Guarda sempre o callback mais recente, sem reinscrever os listeners quando ele muda.
  const onProgressRef = useRef(onProgress);
  useEffect(() => {
    onProgressRef.current = onProgress;
  });

  useEffect(() => {
    let frameId = 0;

    const update = () => {
      frameId = 0;
      const element = elementRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const startLine = viewportHeight * start;
      const endLine = viewportHeight * end - rect.height;
      const progress = (startLine - rect.top) / (startLine - endLine);
      onProgressRef.current(Math.min(1, Math.max(0, progress)));
    };

    const scheduleUpdate = () => {
      if (!frameId) frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [elementRef, start, end]);
}

/** Indica se a página já rolou mais que `threshold` pixels. */
export function useScrolledPast(threshold = 60): boolean {
  const [isScrolledPast, setIsScrolledPast] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolledPast(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return isScrolledPast;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
