"use client";

import { useEffect, useState } from "react";
import { ArrowUp, LayoutGrid, Sparkles } from "@/components/icons";
import { useLayout } from "@/components/layout/layout-context";
import { assistantExamplePrompts } from "@/data/assistant";
import { prefersReducedMotion } from "@/lib/hooks";
import { useRouter } from "@/lib/router";

export type TypewriterPlaceholderProps = {
  /** Frases digitadas e apagadas em sequência, em loop. */
  phrases: readonly string[];
};

export function TypewriterPlaceholder({ phrases }: TypewriterPlaceholderProps) {
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    if (prefersReducedMotion()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sem animação, a primeira frase aparece inteira logo após montar (o primeiro render precisa bater com o SSR)
      setVisibleText(phrases[0]);
      return;
    }

    let phraseIndex = 0;
    let charCount = 0;
    let direction = 1;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const tick = () => {
      const phrase = phrases[phraseIndex];
      charCount += direction;
      setVisibleText(phrase.slice(0, charCount));

      if (direction === 1 && charCount === phrase.length) {
        direction = -1;
        timeoutId = setTimeout(tick, 1700);
      } else if (direction === -1 && charCount === 0) {
        direction = 1;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timeoutId = setTimeout(tick, 380);
      } else {
        timeoutId = setTimeout(tick, direction === 1 ? 42 + Math.random() * 40 : 18);
      }
    };

    timeoutId = setTimeout(tick, 900);
    return () => clearTimeout(timeoutId);
  }, [phrases]);

  return (
    <span className="block truncate">
      {visibleText}
      <span className="prompt-cursor" />
    </span>
  );
}

export type AssistantPromptBarProps = {
  /** Versão menor, usada no prompt flutuante. */
  compact?: boolean;
  className?: string;
};

export function AssistantPromptBar({ compact = false, className = "" }: AssistantPromptBarProps) {
  const { openPalette } = useLayout();

  return (
    <div
      data-hero-prompt={compact ? undefined : ""}
      className={`prompt-shell group flex w-full cursor-text items-center bg-white ${compact ? "h-[54px] gap-2 rounded-[16px] pl-4 pr-2 shadow-[0_18px_50px_-18px_rgba(7,7,48,.45)]" : "h-[64px] gap-3 rounded-[18px] pl-5 pr-2.5 shadow-[0_24px_60px_-30px_rgba(7,7,48,.35)]"} ${className}`}
      onClick={() => openPalette()}
      role="button"
      tabIndex={0}
      aria-label="Perguntar ao assistente da Netuno"
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openPalette();
        }
      }}
    >
      <Sparkles className="h-[18px] w-[18px] shrink-0 text-brand" strokeWidth={1.8} />
      <div className={`min-w-0 flex-1 text-left text-ink-muted ${compact ? "text-[14px]" : "text-[16px]"}`}>
        <TypewriterPlaceholder phrases={assistantExamplePrompts} />
      </div>
      <button
        type="button"
        aria-label="Enviar"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-ink text-white transition-colors duration-500 group-hover:bg-brand"
        onClick={(event) => {
          event.stopPropagation();
          openPalette();
        }}
      >
        <ArrowUp className="h-[18px] w-[18px]" strokeWidth={2} />
      </button>
      <span className="h-6 w-px bg-ink/10" />
      <button
        type="button"
        aria-label="Abrir menu do site"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] text-ink-soft transition-colors hover:bg-sand"
        onClick={(event) => {
          event.stopPropagation();
          openPalette("/");
        }}
      >
        <LayoutGrid className="h-[18px] w-[18px]" strokeWidth={1.8} />
      </button>
    </div>
  );
}

export function FloatingAssistantPrompt() {
  const { paletteOpen, mobileMenu } = useLayout();
  const { path } = useRouter();
  const [isPastHeroPrompt, setIsPastHeroPrompt] = useState(false);

  useEffect(() => {
    const update = () => {
      const heroPrompt = document.querySelector("[data-hero-prompt]");
      setIsPastHeroPrompt(heroPrompt ? heroPrompt.getBoundingClientRect().bottom < 0 : window.scrollY > 420);
    };
    update();
    window.addEventListener("scroll", update, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", update);
  }, [path]);

  const isVisible = isPastHeroPrompt && !paletteOpen && !mobileMenu;

  return (
    <div
      className={`fixed bottom-4 left-1/2 z-40 w-[min(460px,calc(100%-24px))] -translate-x-1/2 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:bottom-6 ${isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <AssistantPromptBar compact />
    </div>
  );
}
