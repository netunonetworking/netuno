"use client";

import { ShaderBackground } from "@/components/fx/shader-background";
import { ClientLogosSection } from "@/components/home/client-logos-section";
import { ClosingCtaSection, DiagnosisCtaBanner } from "@/components/home/cta-sections";
import { SolutionShowcaseTabs } from "@/components/home/solution-showcase-tabs";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { Check, ChevronLeft } from "@/components/icons";
import { useRegisterSections } from "@/components/layout/layout-context";
import { ProjectCardGrid } from "@/components/projects/project-card";
import { ProjectMedia } from "@/components/projects/project-media";
import { AboutNetunoSection } from "@/components/solutions/about-netuno-section";
import { FaqSection } from "@/components/solutions/faq-section";
import { ProcessStepsSection } from "@/components/solutions/process-steps";
import { PrimaryButton, WhiteButton } from "@/components/ui/buttons";
import { NamedIcon } from "@/components/ui/named-icon";
import { Reveal, RevealStagger } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealLines } from "@/components/ui/text-reveal";
import { getProjectBySlug, projects, type MediaTone } from "@/data/projects";
import { solutionMediaBySlug } from "@/data/solution-media";
import type { Solution } from "@/data/solutions";
import { Link, scrollToSection } from "@/lib/router";

/** Tons de fundo das abas da vitrine (seção extra `tabs`), repetidos em ciclo. */
const showcaseTabTones: MediaTone[] = ["mist", "sand", "brand", "mist"];

export type SolutionExtraSectionProps = {
  solution: Solution;
};

/** Seção extra da página da solução: vitrine em abas, público atendido ou modelos de contratação. */
export function SolutionExtraSection({ solution }: SolutionExtraSectionProps) {
  const { extra } = solution;

  if (extra.kind === "tabs") {
    return (
      <section className="section-y container-x">
        <SectionHeading overline={extra.overline} title={extra.title} className="mb-14" />
        <SolutionShowcaseTabs
          tabs={extra.tabs.map((tab, index) => ({
            ...tab,
            tone: showcaseTabTones[index % showcaseTabTones.length],
          }))}
        />
      </section>
    );
  }

  if (extra.kind === "audience") {
    return (
      <section className="section-y container-x">
        <SectionHeading
          overline={extra.overline}
          title={extra.title}
          sub="Uma página pensada para a rotina de quem atende, com o caminho certo até a conversa ou o horário marcado."
        />
        <RevealStagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" step={80}>
          {extra.items.map((item, index) => (
            <div
              className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white p-7 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_34px_60px_-40px_rgba(7,7,48,.45)] md:p-8"
              key={item.title}
            >
              <span className="absolute right-7 top-8 text-[14px] font-semibold text-ink/25 tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="grid h-16 w-16 place-items-center rounded-[18px] bg-brand-mist text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                <NamedIcon name={item.icon} className="h-8 w-8" strokeWidth={1.4} />
              </span>
              <h3 className="mt-12 text-[21px] font-semibold tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </RevealStagger>
      </section>
    );
  }

  return (
    <section className="section-y container-x">
      <SectionHeading overline={extra.overline} title={extra.title} />
      <RevealStagger className="mt-14 grid gap-4 lg:grid-cols-3" step={100}>
        {extra.items.map((model) => (
          <div
            className={`relative isolate flex h-full flex-col overflow-hidden rounded-[24px] p-8 ${model.featured ? "text-white" : "bg-white"}`}
            key={model.name}
          >
            {model.featured && <ShaderBackground variant="dark" />}
            <div className="relative flex items-center justify-between">
              <h3 className="text-[24px] font-semibold tracking-[-0.02em]">{model.name}</h3>
              {model.featured && (
                <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold">Mais escolhido</span>
              )}
            </div>
            <p
              className={`relative mt-3 text-[15px] leading-relaxed ${model.featured ? "text-white/75" : "text-ink-muted"}`}
            >
              {model.desc}
            </p>
            <ul className="relative mt-7 grid gap-3">
              {model.bullets.map((bullet) => (
                <li className="flex items-center gap-3 text-[15px] font-medium" key={bullet}>
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full ${model.featured ? "bg-white text-brand" : "bg-brand-mist text-brand"}`}
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="relative mt-auto pt-9">
              {model.featured ? (
                <WhiteButton
                  to="/contato"
                  state={{
                    servico: solution.name,
                  }}
                  className="w-full"
                >
                  Quero este modelo
                </WhiteButton>
              ) : (
                <Link
                  to="/contato"
                  state={{
                    servico: solution.name,
                  }}
                  className="btn-line inline-flex h-12 w-full items-center justify-center rounded-[12px] text-[15px] font-semibold"
                >
                  <span className="text-gradient">Quero este modelo</span>
                </Link>
              )}
            </div>
          </div>
        ))}
      </RevealStagger>
    </section>
  );
}

export type SolutionDetailPageProps = {
  service: Solution;
};

export function SolutionDetailPage({ service }: SolutionDetailPageProps) {
  useRegisterSections([
    {
      id: "por-que",
      label: "Por que",
    },
    {
      id: "entregas",
      label: "Entregas",
    },
    {
      id: "como-funciona",
      label: "Como funciona",
    },
    {
      id: "duvidas",
      label: "Dúvidas",
    },
  ]);

  const media = solutionMediaBySlug[service.slug];
  const heroMedia = media?.hero;
  // Projetos relacionados à solução primeiro, depois os demais, sem repetir.
  const selectedProjects = [
    ...(media?.related ?? []).map((slug) => getProjectBySlug(slug)).filter((project) => !!project),
    ...projects,
  ].filter((project, index, list) => list.findIndex((other) => other.slug === project.slug) === index);

  return (
    <>
      <section className="relative isolate overflow-hidden pb-10 pt-32 md:pt-40">
        <ShaderBackground variant="light" intro />
        <div className="container-x relative">
          <div className="mx-auto max-w-[900px] text-center">
            <Link
              to="/solucoes"
              className="surge inline-flex items-center gap-1 text-[14px] font-semibold text-ink-muted hover:text-brand"
            >
              <ChevronLeft className="h-4 w-4" />
              {" Soluções"}
            </Link>
            <p
              className="surge eyebrow mt-6"
              style={{
                animationDelay: ".15s",
              }}
            >
              {service.overline}
            </p>
            <RevealLines
              as="h1"
              immediate
              delay={250}
              className="h1-display mt-5"
              lines={[
                service.title[0],
                <span className="text-gradient" key="highlight">
                  {service.title[1]}
                </span>,
              ]}
            />
            <p
              className="surge mx-auto mt-7 max-w-[620px] text-[18px] leading-relaxed text-ink-muted"
              style={{
                animationDelay: ".7s",
              }}
            >
              {service.subtitle}
            </p>
            <div
              className="surge mt-10 flex flex-wrap justify-center gap-3"
              style={{
                animationDelay: ".9s",
              }}
            >
              <PrimaryButton
                to="/contato"
                state={{
                  servico: service.name,
                }}
                size="lg"
              >
                Falar com especialista
              </PrimaryButton>
              <button
                type="button"
                onClick={() => scrollToSection("por-que")}
                className="btn-line inline-flex h-14 items-center rounded-[14px] px-7 text-[16px] font-semibold"
              >
                <span className="text-gradient">Entender mais</span>
              </button>
            </div>
          </div>
          <Reveal variant="scale" delay={300} className="mx-auto mt-16 max-w-[1180px] md:mt-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-[16/8.5]">
              <ProjectMedia
                media={{
                  mock: service.mock,
                  tone: "brand",
                  image: heroMedia?.image,
                  alt: heroMedia?.alt,
                }}
                position={heroMedia?.pos}
                inset="center"
              />
            </div>
          </Reveal>
        </div>
      </section>
      <ClientLogosSection />
      <section id="por-que" className="section-y container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal as="p" className="eyebrow mb-5">
              {service.why.overline}
            </Reveal>
            <RevealLines lines={service.why.title} className="h2-display" />
            <div className="mt-8 grid gap-5 text-[17px] leading-relaxed text-ink-muted">
              {service.why.paragraphs.map((paragraph, index) => (
                <Reveal as="p" delay={150 + index * 100} key={index}>
                  {paragraph}
                </Reveal>
              ))}
            </div>
          </div>
          <RevealStagger className="grid gap-3" step={100}>
            {service.diffs.map((differential, index) => (
              <div
                className="group flex gap-6 rounded-[22px] bg-white p-7 transition-shadow duration-700 hover:shadow-[0_30px_60px_-40px_rgba(7,7,48,.4)] md:gap-8 md:p-8"
                key={differential.title}
              >
                <span className="w-6 shrink-0 text-[26px] font-medium leading-none text-ink/25 tabular-nums transition-colors duration-500 group-hover:text-brand">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{differential.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-ink-muted">{differential.desc}</p>
                </div>
              </div>
            ))}
          </RevealStagger>
        </div>
      </section>
      <section id="entregas" className="section-y container-x">
        <SectionHeading overline="O que entregamos" title={service.deliverTitle} />
        <RevealStagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" step={70}>
          {service.deliver.map((deliverable) => (
            <div
              className="group flex h-full flex-col rounded-[22px] bg-white p-7 transition-shadow duration-700 hover:shadow-[0_30px_60px_-38px_rgba(7,7,48,.4)]"
              key={deliverable.title}
            >
              <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-sand text-ink-soft transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                <NamedIcon name={deliverable.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-10 text-[18px] font-semibold tracking-[-0.015em]">{deliverable.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{deliverable.desc}</p>
            </div>
          ))}
        </RevealStagger>
      </section>
      <ProcessStepsSection
        id="como-funciona"
        title={service.stepsTitle}
        steps={service.steps}
        intro="Etapas claras, com a sua aprovação antes de cada avanço."
      />
      <DiagnosisCtaBanner
        title="Fale com um especialista"
        sub="Conte o seu momento e mostramos por onde começar."
        cta="Falar com especialista"
      />
      <SolutionExtraSection solution={service} />
      <AboutNetunoSection />
      <TestimonialsSection />
      <section className="section-y container-x">
        <SectionHeading align="left" title={["Projetos selecionados"]} className="mb-14" />
        <ProjectCardGrid projects={selectedProjects.slice(0, 2)} />
      </section>
      <div id="duvidas">
        <FaqSection items={service.faq} />
      </div>
      <ClosingCtaSection />
    </>
  );
}
