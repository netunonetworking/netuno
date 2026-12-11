"use client";

import { CardArrowPill } from "@/components/ui/card-arrow-pill";
import { NamedIcon } from "@/components/ui/named-icon";
import { Reveal, RevealStagger } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { industrySectors, type IndustrySector } from "@/data/sectors";
import { Link } from "@/lib/router";

export type SectorCardProps = {
  sector: IndustrySector;
  /** Card horizontal, ocupando a linha inteira. */
  wide?: boolean;
};

/** Card de setor; leva ao contato com o setor já escolhido. */
export function SectorCard({ sector, wide = false }: SectorCardProps) {
  return (
    <Link
      to="/contato"
      state={{
        setor: sector.name,
      }}
      className={`sector-card group relative flex h-full rounded-[18px] bg-white p-8 md:p-10 ${wide ? "flex-col gap-8 md:flex-row md:items-center md:gap-10" : "min-h-[330px] flex-col md:min-h-[372px]"}`}
    >
      <NamedIcon name={sector.icon} className="h-7 w-7 shrink-0 text-brand-night" strokeWidth={1.4} />
      <div className={wide ? "flex-1" : "mt-auto pt-14"}>
        <h3 className="sector-title text-[clamp(24px,2vw,28px)] font-semibold leading-tight tracking-[-0.025em]">
          {sector.name}
        </h3>
        <p className={`mt-3 text-[16px] leading-[1.55] text-ink-muted ${wide ? "max-w-[680px]" : "min-h-[75px]"}`}>
          {sector.desc}
        </p>
      </div>
      <div className={wide ? "" : "mt-10"}>
        <CardArrowPill />
      </div>
    </Link>
  );
}

export type SectorsSectionProps = {
  /** `id` da seção (âncora). */
  id?: string;
};

export function SectorsSection({ id }: SectorsSectionProps) {
  const gridSectors = industrySectors.filter((sector) => !sector.wide);
  const wideSector = industrySectors.find((sector) => sector.wide);

  return (
    <section id={id} className="section-y container-x">
      <SectionHeading
        title={["Setores em que atuamos"]}
        sub="Conhecemos a rotina de quem vive de agenda, de indicação e de balcão, e desenhamos a tecnologia a partir dela."
      />
      <RevealStagger className="mt-14 grid gap-2 md:grid-cols-2 lg:grid-cols-3" itemClassName="h-full" step={90}>
        {gridSectors.map((sector) => (
          <SectorCard sector={sector} key={sector.id} />
        ))}
      </RevealStagger>
      {wideSector && (
        <Reveal delay={200} className="mt-2">
          <SectorCard sector={wideSector} wide />
        </Reveal>
      )}
    </section>
  );
}
