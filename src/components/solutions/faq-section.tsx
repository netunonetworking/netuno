"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import { RevealLines } from "@/components/ui/text-reveal";
import type { SolutionFaqItem } from "@/data/solutions";
import { Link } from "@/lib/router";

export type FaqSectionProps = {
  items: SolutionFaqItem[];
  /** Uma entrada por linha do título. */
  title?: readonly ReactNode[];
};

export function FaqSection({ items, title = ["Perguntas", "frequentes"] }: FaqSectionProps) {
  // Índice da pergunta aberta (a primeira começa aberta; `null` quando todas estão fechadas).
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-y container-x">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal as="p" className="eyebrow mb-5">
            Perguntas frequentes
          </Reveal>
          <RevealLines lines={title} className="h2-display" />
          <Reveal as="p" delay={200} className="mt-5 max-w-[380px] text-[16px] leading-relaxed text-ink-muted">
            Não encontrou o que procurava?{" "}
            <Link to="/contato" className="font-semibold text-brand underline-offset-4 hover:underline">
              Fale com a gente
            </Link>
            .
          </Reveal>
        </div>
        <div className="border-t border-ink/10">
          {items.map((item, index) => (
            <Reveal
              delay={index * 80}
              className={`border-b border-ink/10 ${openIndex === index ? "acc-open" : ""}`}
              key={item.q}
            >
              <button
                type="button"
                onClick={() => setOpenIndex((current) => (current === index ? null : index))}
                aria-expanded={openIndex === index}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-[18px] font-semibold leading-snug tracking-[-0.01em] md:text-[20px]">{item.q}</span>
                <span className="acc-icon grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/12 bg-white">
                  <Plus className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </button>
              <div className="acc-body">
                <div>
                  <p className="max-w-[640px] pb-7 text-[16px] leading-relaxed text-ink-muted">{item.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
