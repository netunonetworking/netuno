"use client";

import { ShaderBackground } from "@/components/fx/shader-background";
import { ClientLogosSection } from "@/components/home/client-logos-section";
import { ClosingCtaSection, DiagnosisCtaBanner } from "@/components/home/cta-sections";
import { JourneyGrowthCurve, JourneyStages } from "@/components/home/journey";
import { SectorsSection } from "@/components/home/sectors-section";
import { SolutionShowcaseTabs, type SolutionShowcaseTab } from "@/components/home/solution-showcase-tabs";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { AssistantPromptBar } from "@/components/layout/assistant-prompt";
import { ProjectCardGrid } from "@/components/projects/project-card";
import { OutlineButton } from "@/components/ui/buttons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealLines, ScrollLitText } from "@/components/ui/text-reveal";
import { trabalhaBrasilNotebook } from "@/data/project-images";
import { getProjectBySlug, homeProjects } from "@/data/projects";

/** Abas da vitrine "O que construímos" da home. */
export const homeSolutionTabs: SolutionShowcaseTab[] = [
  {
    label: "E-commerce",
    title: "A sua loja aberta 24 horas",
    desc: "Catálogo, Pix, cartão, frete e estoque integrados, com um painel simples para gerenciar as vendas.",
    bullets: ["Checkout curto", "Pix na hora", "Pedidos e estoque"],
    mock: "store",
    to: "/solucoes/e-commerce",
    tone: "mist",
    image: getProjectBySlug("ervario")?.cover.image,
    pos: "center top",
    alt: "Loja virtual da Ervário, de cosméticos naturais",
  },
  {
    label: "Sites",
    title: "Um site à altura do que você entrega",
    desc: "Design exclusivo, estrutura pronta para o Google e um painel para você atualizar sem depender de ninguém.",
    bullets: ["SEO desde a estrutura", "Painel de edição", "Rápido e seguro"],
    mock: "site",
    to: "/solucoes/sites",
    tone: "sand",
    image: trabalhaBrasilNotebook,
    alt: "Site do Trabalha Brasil em um notebook",
  },
  {
    label: "Landing pages",
    title: "Uma página que transforma visita em cliente",
    desc: "Oferta clara, provas de confiança e um botão que leva direto para o WhatsApp ou para a agenda.",
    bullets: ["Texto de conversão", "WhatsApp e agenda integrados", "Pixel e GA4 configurados"],
    mock: "landing",
    to: "/solucoes/landing-pages",
    tone: "mist",
    image: getProjectBySlug("newupware")?.cover.image,
    alt: "Landing page da NewUpware em um monitor",
  },
  {
    label: "Sistemas",
    title: "Software do jeito que a sua operação funciona",
    desc: "Agenda, ordens de serviço, financeiro e CRM feitos para o seu processo, e não o contrário.",
    bullets: ["Protótipo antes do código", "Integrações e APIs", "Acesso de qualquer lugar"],
    mock: "dashboard",
    to: "/solucoes/sistemas",
    tone: "sand",
    image: getProjectBySlug("snap-pix")?.cover.image,
    pos: "center top",
    alt: "Snap Pix, gerador de QR Code Pix com valor para cada produto",
  },
  {
    label: "IA & automações",
    title: "IA que atende enquanto você trabalha",
    desc: "Assistentes no WhatsApp que respondem na hora, agendam e chamam a equipe quando precisa.",
    bullets: ["Atendimento 24 horas", "Agendamento automático", "Passa para um humano"],
    mock: "chat",
    to: "/solucoes/ia",
    tone: "brand",
  },
];

export function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32">
        <ShaderBackground variant="light" intro />
        <div className="container-x relative w-full">
          <div className="mx-auto max-w-[1180px] text-center">
            <RevealLines
              as="h1"
              immediate
              delay={250}
              step={140}
              className="h1-display text-[clamp(40px,4.9vw,72px)]"
              lines={[
                "Sites, sistemas e IA",
                <span className="text-gradient" key="highlight">
                  que fazem seu negócio crescer
                </span>,
              ]}
            />
            <p
              className="surge mx-auto mt-7 max-w-[600px] text-[18px] leading-relaxed text-ink-muted md:text-[19px]"
              style={{
                animationDelay: "0.75s",
              }}
            >
              Landing pages, e-commerce e software sob medida, do primeiro rascunho ao resultado, com um time só.
            </p>
            <div
              className="surge mx-auto mt-10 max-w-[620px]"
              style={{
                animationDelay: "1s",
              }}
            >
              <AssistantPromptBar />
            </div>
          </div>
        </div>
      </section>
      <ClientLogosSection />
      <section className="container-x pb-6 pt-24 md:pt-36">
        <div className="mx-auto max-w-[1000px] text-center">
          <ScrollLitText
            className="text-[clamp(26px,3vw,40px)] font-medium leading-[1.25] tracking-[-0.025em]"
            text="Somos a Netuno, um estúdio de design e tecnologia de Curitiba. Criamos sites, lojas virtuais, sistemas e soluções com IA para negócios que querem crescer, com design de verdade e código feito sob medida."
          />
          <Reveal as="p" delay={100} className="mx-auto mt-10 max-w-[620px] text-[18px] leading-relaxed text-ink-muted">
            Hoje, colocar um site no ar é fácil. Difícil é ele trazer clientes. Do diagnóstico ao resultado:
          </Reveal>
        </div>
      </section>
      <section className="pb-10">
        <JourneyGrowthCurve />
        <JourneyStages />
      </section>
      <section className="section-y container-x">
        <SectionHeading
          overline="O que construímos"
          title={["Tudo o que o seu negócio precisa,", "em um só time"]}
          className="mb-14"
        />
        <SolutionShowcaseTabs tabs={homeSolutionTabs} />
      </section>
      <DiagnosisCtaBanner />
      <section className="section-y container-x">
        <SectionHeading
          title={["Projetos que fazem", "negócios crescerem"]}
          sub="Cada projeto começa com uma pergunta simples: o que precisa melhorar no negócio?"
          className="mb-14 md:mb-20"
        />
        <ProjectCardGrid projects={homeProjects} />
        <Reveal className="mt-16 flex justify-center md:mt-20">
          <OutlineButton to="/projetos" arrow>
            Ver todos os projetos
          </OutlineButton>
        </Reveal>
      </section>
      <SectorsSection />
      <TestimonialsSection />
      <ClosingCtaSection />
    </>
  );
}
