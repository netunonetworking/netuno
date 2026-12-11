"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Check } from "@/components/icons";
import { ProjectMedia } from "@/components/projects/project-media";
import type { MediaTone } from "@/data/projects";
import type { SolutionTab } from "@/data/solutions";
import { useInView } from "@/lib/hooks";
import { Link } from "@/lib/router";

/** Aba da vitrine de soluções (home e páginas de solução). */
export type SolutionShowcaseTab = SolutionTab & {
  /** Fundo atrás do mockup; o padrão é `mist`. */
  tone?: MediaTone;
  /** Destino do link "Saber mais"; sem ele, o link não aparece. */
  to?: string;
};

export type SolutionShowcaseTabsProps = {
  tabs: readonly SolutionShowcaseTab[];
  /** Tempo de cada aba antes de avançar sozinha, em milissegundos. */
  duration?: number;
};

export function SolutionShowcaseTabs({ tabs, duration = 7000 }: SolutionShowcaseTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [containerRef, isInView] = useInView({
    once: false,
    threshold: 0.25,
  });
  const activeTab = tabs[activeIndex];
  const goToNextTab = () => setActiveIndex((index) => (index + 1) % tabs.length);
  const progressFillStyle: CSSProperties & Record<"--tab-dur", string> = {
    "--tab-dur": `${duration}ms`,
  };

  return (
    <div ref={containerRef}>
      <div className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <div
          className="flex min-w-max gap-2 md:grid md:min-w-0"
          style={{
            gridTemplateColumns: `repeat(${tabs.length}, minmax(0,1fr))`,
          }}
          role="tablist"
        >
          {tabs.map((tab, index) => (
            <button
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`group min-w-[150px] rounded-[14px] px-4 pb-3 pt-3.5 text-left transition-colors duration-500 ${index === activeIndex ? "bg-white" : "hover:bg-white/60"}`}
              key={tab.label}
            >
              <span
                className={`block text-[15px] font-semibold transition-colors ${index === activeIndex ? "text-ink" : "text-ink-muted group-hover:text-ink"}`}
              >
                {tab.label}
              </span>
              <span className="relative mt-3 block h-[3px] overflow-hidden rounded-full bg-ink/8">
                {index === activeIndex && (
                  // A barra avança a aba ao terminar a animação; a `key` reinicia a animação
                  // quando a aba muda ou a vitrine volta a aparecer na tela.
                  <span
                    className={`tab-fill absolute inset-0 rounded-full bg-brand ${isHovered || !isInView ? "paused" : ""}`}
                    style={progressFillStyle}
                    onAnimationEnd={goToNextTab}
                    key={`${activeIndex}-${isInView}`}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div
        className="mt-4 grid items-center gap-8 overflow-hidden rounded-[28px] bg-white p-6 md:p-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14 lg:p-12"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="fade-swap" key={`txt-${activeIndex}`}>
          <p className="eyebrow">{activeTab.label}</p>
          <h3 className="mt-4 text-[clamp(26px,2.4vw,34px)] font-semibold leading-[1.1] tracking-[-0.03em]">
            {activeTab.title}
          </h3>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">{activeTab.desc}</p>
          <ul className="mt-6 grid gap-2.5">
            {activeTab.bullets.map((bullet) => (
              <li className="flex items-center gap-3 text-[15px] font-medium text-ink-soft" key={bullet}>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-mist text-brand">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          {activeTab.to && (
            <Link to={activeTab.to} className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
              {"Saber mais "}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <div className="fade-swap relative aspect-[16/11] overflow-hidden rounded-[20px]" key={`mock-${activeIndex}`}>
          <ProjectMedia
            media={{
              mock: activeTab.mock,
              tone: activeTab.tone ?? "mist",
              image: activeTab.image,
              alt: activeTab.alt,
              pos: activeTab.pos,
            }}
          />
        </div>
      </div>
    </div>
  );
}
