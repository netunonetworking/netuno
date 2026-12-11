"use client";

import { clientLogos } from "@/components/brand/client-logos";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";

export type ClientLogosSectionProps = {
  /** Frase exibida acima da faixa de logos. */
  label?: string;
};

export function ClientLogosSection({
  label = "Marcas que o nosso time já ajudou a desenhar e construir",
}: ClientLogosSectionProps) {
  return (
    <section className="py-14 md:py-20">
      <Reveal as="p" className="container-x mb-10 text-center text-[15px] text-ink-muted">
        {label}
      </Reveal>
      <Reveal variant="fade" delay={150}>
        <Marquee>
          {[...clientLogos, ...clientLogos].map((logo, index) => (
            <span
              role="img"
              aria-label={logo.name}
              title={logo.name}
              className="client-logo mx-4 block text-ink/45 transition-colors duration-500 hover:text-ink md:mx-8"
              style={{
                height: logo.h,
              }}
              dangerouslySetInnerHTML={{
                __html: logo.svg,
              }}
              key={logo.name + index}
            />
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
