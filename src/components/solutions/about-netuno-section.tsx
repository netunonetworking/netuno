"use client";

import { Reveal } from "@/components/ui/reveal";
import { ScrollLitText } from "@/components/ui/text-reveal";
import { Link } from "@/lib/router";

export function AboutNetunoSection() {
  return (
    <section className="section-y container-x">
      <div className="mx-auto max-w-[980px] text-center">
        <Reveal as="p" className="eyebrow mb-6">
          Sobre a Netuno
        </Reveal>
        <ScrollLitText
          className="text-[clamp(24px,2.7vw,36px)] font-medium leading-[1.3] tracking-[-0.02em]"
          text="Somos um estúdio de design e tecnologia de Curitiba. Três sócios especialistas em design, front-end e back-end, cuidando do seu projeto do primeiro rascunho ao crescimento, sem intermediários."
        />
        <Reveal delay={200} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/sobre"
            className="btn-line inline-flex h-12 items-center rounded-[12px] px-6 text-[15px] font-semibold"
          >
            <span className="text-gradient">Conheça o time</span>
          </Link>
          <Link
            to="/projetos"
            className="inline-flex h-12 items-center rounded-[12px] px-5 text-[15px] font-semibold text-ink-soft hover:text-brand"
          >
            Ver projetos →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
