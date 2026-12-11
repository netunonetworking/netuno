"use client";

import { useRef, type ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { RevealLines } from "@/components/ui/text-reveal";
import type { SolutionStep } from "@/data/solutions";
import { useElementScrollProgress } from "@/lib/hooks";

export type ProcessStepsSectionProps = {
  overline?: ReactNode;
  /** Uma entrada por linha do título. */
  title: readonly ReactNode[];
  intro?: ReactNode;
  steps: SolutionStep[];
  id?: string;
};

/** Estilo do marcador de cada etapa, apagado e aceso (`step-on`). */
const stepDotStyles =
  "[data-step] .step-dot{transition:background .6s,color .6s,border-color .6s,box-shadow .6s}[data-step].step-on .step-dot{background:#1d1df4;color:#fff;border-color:#1d1df4;box-shadow:0 0 0 6px rgba(29,29,244,.12)}";

export function ProcessStepsSection({
  overline = "Como funciona",
  title,
  intro,
  steps,
  id,
}: ProcessStepsSectionProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const progressLineRef = useRef<HTMLSpanElement>(null);

  // Conforme a lista passa pela tela, a linha azul cresce e as etapas já alcançadas acendem.
  useElementScrollProgress(
    listRef,
    (progress) => {
      if (progressLineRef.current) {
        progressLineRef.current.style.transform = `scaleY(${progress})`;
      }
      listRef.current?.querySelectorAll("[data-step]").forEach((step, index, allSteps) => {
        step.classList.toggle("step-on", progress >= (index / Math.max(1, allSteps.length - 1)) * 0.98 - 0.001);
      });
    },
    {
      start: 0.62,
      end: 0.62,
    },
  );

  return (
    <section id={id} className="section-y container-x">
      <style>{stepDotStyles}</style>
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <Reveal as="p" className="eyebrow mb-5">
            {overline}
          </Reveal>
          <RevealLines lines={title} className="h2-display" />
          {intro && (
            <Reveal as="p" delay={200} className="mt-5 max-w-[420px] text-[17px] leading-relaxed text-ink-muted">
              {intro}
            </Reveal>
          )}
        </div>
        <ol ref={listRef} className="relative">
          <span className="absolute bottom-6 left-[21px] top-6 w-[2px] rounded-full bg-ink/10" aria-hidden />
          <span
            ref={progressLineRef}
            className="absolute bottom-6 left-[21px] top-6 w-[2px] origin-top rounded-full bg-brand"
            style={{
              transform: "scaleY(0)",
            }}
            aria-hidden
          />
          {steps.map((step, index) => (
            <Reveal as="li" delay={index * 60} className="relative flex gap-6 pb-12 last:pb-0" key={step.title}>
              <div data-step className="contents">
                <span className="step-dot relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/12 bg-sand text-[15px] font-semibold text-ink-soft">
                  {index + 1}
                </span>
                <div className="pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[21px] font-semibold tracking-[-0.02em]">{step.title}</h3>
                    {step.tag && (
                      <span className="rounded-full bg-brand-mist px-2.5 py-0.5 text-[12px] font-semibold text-brand">
                        {step.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 max-w-[460px] text-[16px] leading-relaxed text-ink-muted">{step.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
