"use client";

import { ShaderBackground } from "@/components/fx/shader-background";
import { ClosingCtaSection, DiagnosisCtaBanner } from "@/components/home/cta-sections";
import { JourneyGrowthCurve, JourneyStages } from "@/components/home/journey";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { ArrowUpRight } from "@/components/icons";
import { useRegisterSections } from "@/components/layout/layout-context";
import { ProjectMedia } from "@/components/projects/project-media";
import { AboutNetunoSection } from "@/components/solutions/about-netuno-section";
import { ProcessStepsSection } from "@/components/solutions/process-steps";
import { PrimaryButton } from "@/components/ui/buttons";
import { NamedIcon } from "@/components/ui/named-icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealLines } from "@/components/ui/text-reveal";
import type { MediaTone } from "@/data/projects";
import { solutionMediaBySlug } from "@/data/solution-media";
import { solutionSummaries, solutions } from "@/data/solutions";
import { Link, scrollToSection } from "@/lib/router";

/** Largura de cada card de solução na grade de 6 colunas (3 em cima, 2 embaixo), na ordem de `solutions`. */
export const solutionCardSpanClasses: string[] = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

/** Tom de fundo do mockup de cada card de solução, na ordem de `solutions`. */
export const solutionCardTones: MediaTone[] = ["mist", "sand", "mist", "sand", "brand"];

export function SolutionsPage() {
  useRegisterSections([
    {
      id: "jornada",
      label: "Jornada",
    },
    {
      id: "solucoes",
      label: "Soluções",
    },
    {
      id: "processo",
      label: "Processo",
    },
    {
      id: "sobre",
      label: "Sobre nós",
    },
    {
      id: "depoimentos",
      label: "Depoimentos",
    },
  ]);

  return (
    <>
      <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden pb-16 pt-36">
        <ShaderBackground variant="light" intro />
        <div className="container-x relative">
          <div className="mx-auto max-w-[920px] text-center">
            <p
              className="surge eyebrow"
              style={{
                animationDelay: ".1s",
              }}
            >
              Soluções
            </p>
            <RevealLines
              as="h1"
              immediate
              delay={250}
              className="h1-display mt-6"
              lines={[
                "Do diagnóstico ao resultado:",
                <span className="text-gradient" key="highlight">
                  soluções de ponta a ponta
                </span>,
              ]}
            />
            <p
              className="surge mx-auto mt-7 max-w-[600px] text-[18px] leading-relaxed text-ink-muted"
              style={{
                animationDelay: ".75s",
              }}
            >
              Landing pages, sites, e-commerce, sistemas sob medida e IA. Você escolhe por onde começar, e a gente
              acompanha até o crescimento.
            </p>
            <div
              className="surge mt-10 flex flex-wrap justify-center gap-3"
              style={{
                animationDelay: ".95s",
              }}
            >
              <PrimaryButton to="/contato" size="lg">
                Falar com especialista
              </PrimaryButton>
              <button
                type="button"
                onClick={() => scrollToSection("jornada")}
                className="btn-line inline-flex h-14 items-center rounded-[14px] px-7 text-[16px] font-semibold"
              >
                <span className="text-gradient">Ver como trabalhamos</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="jornada" className="pt-16 md:pt-24">
        <JourneyGrowthCurve />
        <JourneyStages />
      </section>
      <section id="solucoes" className="section-y container-x">
        <SectionHeading overline="O que fazemos" title={["As soluções", "que entregamos"]} />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {solutions.map((solution, index) => {
            // Toda solução tem um resumo em `solutionSummaries` (é de lá que vem o ícone).
            const summary = solutionSummaries.find((item) => item.slug === solution.slug)!;
            const cardMedia = solutionMediaBySlug[solution.slug]?.card;
            return (
              <Reveal
                delay={(index % 3) * 100}
                className={`${solutionCardSpanClasses[index]} ${index === 4 ? "md:col-span-2" : ""}`}
                key={solution.slug}
              >
                <Link
                  to={`/solucoes/${solution.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white p-7 transition-shadow duration-700 hover:shadow-[0_30px_60px_-35px_rgba(7,7,48,.4)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-[11px] bg-sand-2 text-ink-soft transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                      <NamedIcon name={summary.icon} className="h-[19px] w-[19px]" />
                    </span>
                    <p className="eyebrow">{solution.name}</p>
                  </div>
                  <h3 className="mt-6 text-[clamp(22px,1.9vw,27px)] font-semibold leading-[1.15] tracking-[-0.025em]">
                    {solution.hubTitle}
                  </h3>
                  <p className="mb-7 mt-2 text-[15px] leading-relaxed text-ink-muted">{solution.hubDesc}</p>
                  <div className="relative mt-auto aspect-[16/10] overflow-hidden rounded-[16px]">
                    <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                      <ProjectMedia
                        media={{
                          mock: solution.mock,
                          tone: solutionCardTones[index],
                          image: cardMedia?.image,
                          alt: cardMedia?.alt,
                        }}
                        position={cardMedia?.pos}
                      />
                    </div>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
                    {"Saber mais "}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <DiagnosisCtaBanner />
      <ProcessStepsSection
        id="processo"
        overline="Como trabalhamos"
        title={["Um processo claro,", "do primeiro contato ao crescimento"]}
        intro="Em qualquer solução, você sabe o que vai acontecer, quando e quanto custa. Sem surpresas no meio do caminho."
        steps={[
          {
            title: "Diagnóstico gratuito",
            desc: "Uma conversa para entender o seu negócio, o seu momento e o que precisa melhorar.",
          },
          {
            title: "Proposta",
            desc: "Escopo, prazo e investimento por escrito, com a solução recomendada para o seu caso.",
          },
          {
            title: "Design",
            desc: "Estrutura, textos e interface aprovados com você no Figma antes do código.",
          },
          {
            title: "Construção",
            desc: "Desenvolvimento com entregas frequentes e testes em vários aparelhos.",
          },
          {
            title: "Lançamento",
            desc: "Publicação, treinamento e acompanhamento de perto nas primeiras semanas.",
          },
          {
            title: "Evolução",
            desc: "Métricas, melhorias e novas funcionalidades conforme o negócio cresce.",
            tag: "Mensal",
          },
        ]}
      />
      <div id="sobre">
        <AboutNetunoSection />
      </div>
      <TestimonialsSection id="depoimentos" />
      <ClosingCtaSection />
    </>
  );
}
