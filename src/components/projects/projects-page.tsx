"use client";

import { DotGlobeCanvas } from "@/components/fx/dot-globe";
import { ClosingCtaSection, DiagnosisCtaBanner } from "@/components/home/cta-sections";
import { ProjectCardGrid } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { RevealLines } from "@/components/ui/text-reveal";
import { projects } from "@/data/projects";

export function ProjectsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-24 pt-40 md:pb-32 md:pt-48">
        <div className="absolute inset-x-0 bottom-0 top-0 rv-fade is-in">
          <DotGlobeCanvas />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-sand to-transparent" />
        <div className="container-x relative text-center">
          <p className="surge eyebrow">Projetos</p>
          <RevealLines
            as="h1"
            immediate
            delay={200}
            className="h1-display mx-auto mt-6 max-w-[900px]"
            lines={[
              "Projetos que movem",
              <span className="text-gradient" key="highlight">
                negócios de verdade
              </span>,
            ]}
          />
          <p
            className="surge mx-auto mt-7 max-w-[560px] text-[18px] leading-relaxed text-ink-muted"
            style={{
              animationDelay: ".7s",
            }}
          >
            Landing pages, sites, lojas virtuais, sistemas e automações com IA, sempre ligados a um resultado do
            negócio.
          </p>
        </div>
      </section>
      <section className="container-x pb-24">
        <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-5 text-[14px] text-ink-muted">
          <span>
            {projects.length}
            {" projetos"}
          </span>
          <span>Produtos digitais do nosso time · mais projetos em breve</span>
        </Reveal>
        <ProjectCardGrid projects={projects} />
      </section>
      <DiagnosisCtaBanner
        title="O próximo projeto pode ser o seu"
        sub="Conte o que você precisa e mostramos por onde começar."
        cta="Falar com especialista"
      />
      <ClosingCtaSection />
    </>
  );
}
