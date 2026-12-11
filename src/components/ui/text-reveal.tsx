"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLElementType,
  type ReactNode,
} from "react";
import { useElementScrollProgress, useInView } from "@/lib/hooks";

export type RevealLinesProps = {
  /** Uma entrada por linha; cada linha sobe por trás de uma máscara. */
  lines: readonly ReactNode[];
  as?: HTMLElementType;
  className?: string;
  lineClassNames?: readonly string[];
  /** Atraso da primeira linha, em milissegundos. */
  delay?: number;
  /** Intervalo entre as linhas, em milissegundos. */
  step?: number;
  /** Anima logo após montar, sem esperar o elemento entrar na tela. */
  immediate?: boolean;
};

export function RevealLines({
  lines,
  as = "h2",
  className = "",
  lineClassNames = [],
  delay = 0,
  step = 110,
  immediate = false,
}: RevealLinesProps) {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.3 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (!immediate) return;
    const frame = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [immediate]);

  const isRevealed = immediate ? isMounted : isInView;

  return createElement(
    as,
    {
      ref,
      className: `${className} ${isRevealed ? "is-in" : ""}`,
    },
    lines.map((line, index) => (
      <span className="lm" key={index}>
        <span
          className={lineClassNames[index] ?? ""}
          style={{
            transitionDelay: `${delay + index * step}ms`,
          }}
        >
          {line}
        </span>
      </span>
    )),
  );
}

export type RevealWordsSegment = {
  text: string;
  /** Quebra de linha no lugar deste trecho. */
  br?: boolean;
  /** Aplica o degradê da marca nas palavras deste trecho. */
  gradient?: boolean;
  className?: string;
};

export type RevealWordsPart = string | RevealWordsSegment;

export type RevealWordsProps = {
  parts: readonly RevealWordsPart[];
  as?: HTMLElementType;
  className?: string;
  /** Atraso da primeira palavra, em milissegundos. */
  delay?: number;
  /** Intervalo entre as palavras, em milissegundos. */
  step?: number;
};

export function RevealWords({ parts, as = "h2", className = "", delay = 0, step = 70 }: RevealWordsProps) {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.3 });
  let wordCount = 0;
  const content: ReactNode[] = [];

  parts.forEach((rawPart, partIndex) => {
    const part: RevealWordsSegment = typeof rawPart === "string" ? { text: rawPart } : rawPart;
    if (part.br) {
      content.push(<br key={`br${partIndex}`} />);
      return;
    }
    const words = part.text.split(" ").filter(Boolean);
    words.forEach((word, wordIndex) => {
      const order = wordCount++;
      const gradientStyle: CSSProperties | undefined = part.gradient
        ? {
            backgroundImage: "linear-gradient(90deg, #0b0b4a 0%, #1d1df4 48%, #6a4dff 100%)",
            backgroundSize: `${words.length * 100}% 100%`,
            backgroundPosition: `${words.length > 1 ? (wordIndex / (words.length - 1)) * 100 : 50}% 0`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
          }
        : undefined;
      content.push(
        <span className="wm" key={`${partIndex}-${wordIndex}`}>
          <span
            className={part.className}
            style={{
              transitionDelay: `${delay + order * step}ms`,
              ...gradientStyle,
            }}
          >
            {word}
          </span>
        </span>,
        " ",
      );
    });
  });

  return createElement(
    as,
    {
      ref,
      className: `${className} ${isInView ? "is-in" : ""}`,
    },
    content,
  );
}

export type HandwrittenRevealProps = {
  /** Texto escrito à mão; o tamanho define a duração da animação. */
  children: string;
  className?: string;
  /** Atraso da animação, em milissegundos. */
  delay?: number;
  /** Anima logo após montar, sem esperar o elemento entrar na tela. */
  immediate?: boolean;
};

export function HandwrittenReveal({ children, className = "", delay = 0, immediate = false }: HandwrittenRevealProps) {
  const [ref, isInView] = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (!immediate) return;
    const timeout = setTimeout(() => setIsMounted(true), 30);
    return () => clearTimeout(timeout);
  }, [immediate]);

  const durationSeconds = Math.min(2.2, 0.5 + children.length * 0.07);
  const style: CSSProperties & Record<"--hw-dur", string> = {
    "--hw-dur": `${durationSeconds}s`,
    transitionDelay: `${delay}ms`,
  };

  return (
    <span
      ref={ref}
      className={`hw serif-accent ${(immediate ? isMounted : isInView) ? "is-in" : ""} ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

export type ScrollLitTextProps = {
  /** Texto dividido em palavras que acendem conforme a rolagem. */
  text: string;
  className?: string;
  dark?: boolean;
  as?: HTMLElementType;
};

export function ScrollLitText({ text, className = "", dark = false, as = "p" }: ScrollLitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useElementScrollProgress(
    ref,
    (progress: number) => {
      const element = ref.current;
      if (!element) return;
      const wordElements = element.querySelectorAll(".sl-word");
      const litCount = Math.round(progress * wordElements.length * 1.05);
      wordElements.forEach((wordElement, index) => {
        wordElement.classList.toggle("on", index < litCount);
      });
    },
    {
      start: 0.9,
      end: 0.55,
    },
  );

  return createElement(
    as,
    // eslint-disable-next-line react-hooks/refs -- createElement só entrega a ref ao elemento; ela não é lida durante o render
    {
      ref,
      className: `${dark ? "sl-dark" : ""} ${className}`,
    },
    words.map((word, index) => (
      <span className="sl-word" key={index}>
        {word}
        {" "}
      </span>
    )),
  );
}
