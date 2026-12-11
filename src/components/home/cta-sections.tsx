"use client";

import { ShaderBackground } from "@/components/fx/shader-background";
import { PrimaryButton, WhiteButton } from "@/components/ui/buttons";
import { NamedIcon } from "@/components/ui/named-icon";
import { Reveal } from "@/components/ui/reveal";
import { RevealWords } from "@/components/ui/text-reveal";
import { siteConfig } from "@/lib/site";

export type DiagnosisCtaBannerProps = {
  title?: string;
  sub?: string;
  /** Texto do botão que leva ao contato. */
  cta?: string;
};

export function DiagnosisCtaBanner({
  title = "Agende um diagnóstico gratuito",
  sub = "Entenda como a tecnologia pode trazer mais clientes para o seu negócio.",
  cta = "Agendar diagnóstico",
}: DiagnosisCtaBannerProps) {
  return (
    <section className="container-x py-10 md:py-16">
      <Reveal
        variant="scale"
        className="relative isolate overflow-hidden rounded-[28px] px-7 py-14 text-white md:px-16 md:py-20"
      >
        <ShaderBackground variant="dark" />
        <div className="relative grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.05] tracking-[-0.03em]">{title}</h2>
            <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-white/75">{sub}</p>
          </div>
          <WhiteButton to="/contato" size="lg">
            {cta}
          </WhiteButton>
        </div>
      </Reveal>
    </section>
  );
}

type FloatingIcon = {
  /** Nome de ícone aceito por `NamedIcon`. */
  icon: string;
  /** Posição, tamanho e animação de flutuação do círculo. */
  className: string;
};

/** Ícones que flutuam ao redor do título do CTA final (apenas em telas grandes). */
const closingCtaFloatingIcons: FloatingIcon[] = [
  {
    icon: "layout",
    className: "left-[4%] top-[8%] h-16 w-16 float-a",
  },
  {
    icon: "cart",
    className: "left-[12%] top-[58%] h-20 w-20 float-b",
  },
  {
    icon: "globe",
    className: "left-[24%] top-[-6%] h-12 w-12 float-c",
  },
  {
    icon: "sparkles",
    className: "right-[5%] top-[12%] h-20 w-20 float-b",
  },
  {
    icon: "boxes",
    className: "right-[14%] top-[62%] h-16 w-16 float-c",
  },
  {
    icon: "message",
    className: "right-[25%] top-[-4%] h-12 w-12 float-a",
  },
];

export function ClosingCtaSection() {
  return (
    <section className="section-y relative overflow-hidden">
      <div className="container-x relative">
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
          {closingCtaFloatingIcons.map((floatingIcon, index) => (
            <Reveal
              variant="scale"
              delay={300 + index * 90}
              className={`absolute ${floatingIcon.className}`}
              key={index}
            >
              <span className="grid h-full w-full place-items-center rounded-full border border-ink/6 bg-white text-brand shadow-[0_20px_40px_-20px_rgba(7,7,48,.35)]">
                <NamedIcon name={floatingIcon.icon} className="h-[38%] w-[38%]" />
              </span>
            </Reveal>
          ))}
        </div>
        <div className="relative mx-auto max-w-[760px] text-center">
          <RevealWords
            as="h2"
            className="text-[clamp(36px,4.6vw,60px)] font-semibold leading-[1.04] tracking-[-0.035em]"
            parts={[
              "Vamos tirar a sua ideia",
              {
                text: "",
                br: true,
              },
              {
                text: "do papel?",
                gradient: true,
              },
            ]}
          />
          <Reveal as="p" delay={500} className="mx-auto mt-6 max-w-[460px] text-[17px] leading-relaxed text-ink-muted">
            Fale com um especialista e descubra por onde começar. Sem compromisso.
          </Reveal>
          <Reveal delay={650} className="mt-9">
            <PrimaryButton to="/contato" size="lg">
              {siteConfig.cta}
            </PrimaryButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
