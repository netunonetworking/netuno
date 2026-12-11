"use client";

import { useEffect, useState } from "react";
import { ClosingCtaSection } from "@/components/home/cta-sections";
import { ArrowUpRight, Check, ChevronRight, LinkHorizontal } from "@/components/icons";
import { ProjectCard, type ProjectWithPlaceholder } from "@/components/projects/project-card";
import { ProjectMedia } from "@/components/projects/project-media";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { Reveal, RevealStagger } from "@/components/ui/reveal";
import { RevealLines, RevealWords } from "@/components/ui/text-reveal";
import { projects } from "@/data/projects";
import { Link } from "@/lib/router";

/** Depoimento do cliente na página do projeto. */
export type ProjectTestimonial = {
  quote: string;
  name: string;
  role: string;
};

/**
 * Projeto como a página de detalhe o lê: inclui os campos opcionais do design
 * (`placeholder`, `testimonial`) que `@/data/projects` ainda não declara.
 */
export type ProjectDetail = ProjectWithPlaceholder & {
  testimonial?: ProjectTestimonial;
};

/** Botões para copiar ou compartilhar o endereço da página atual. */
export function ProjectShareButtons() {
  const [isCopied, setIsCopied] = useState(false);
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a URL só existe no navegador; o primeiro render precisa bater com o SSR
    setPageUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(pageUrl);

  const handleCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // Sem acesso à área de transferência: o botão continua como está.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopyClick}
        className="inline-flex h-11 items-center gap-2 rounded-[12px] border border-ink/10 bg-white px-4 text-[14px] font-semibold hover:border-brand hover:text-brand"
      >
        {isCopied ? <Check className="h-4 w-4" /> : <LinkHorizontal className="h-4 w-4" />}
        {isCopied ? "Link copiado" : "Copiar link"}
      </button>
      <a
        href={`https://wa.me/?text=${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-11 items-center rounded-[12px] border border-ink/10 bg-white px-4 text-[14px] font-semibold hover:border-brand hover:text-brand"
      >
        WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-11 items-center rounded-[12px] border border-ink/10 bg-white px-4 text-[14px] font-semibold hover:border-brand hover:text-brand"
      >
        LinkedIn
      </a>
    </div>
  );
}

export type ProjectDetailPageProps = {
  project: ProjectDetail;
};

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const otherProjects = projects.filter((other) => other.slug !== project.slug).slice(0, 3);

  return (
    <div className="bg-white">
      <section className="container-x pb-14 pt-32 md:pt-40">
        {project.placeholder && (
          <div className="surge mb-8 flex flex-wrap items-center gap-3 rounded-[14px] border border-dashed border-sand-3 bg-sand/60 px-4 py-3 text-[14px] text-ink-muted">
            <PlaceholderBadge>Projeto de exemplo</PlaceholderBadge>
            {"Este é o modelo da página de projeto. Os textos e imagens reais entram em "}
            <code className="font-mono text-[13px] text-ink">src/content/projects.ts</code>.
          </div>
        )}
        <nav className="surge flex items-center gap-1.5 text-[14px] text-ink-muted" aria-label="Breadcrumb">
          <Link to="/projetos" className="hover:text-brand">
            Todos os projetos
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-ink">{project.client}</span>
        </nav>
        <RevealWords
          as="h1"
          className="mt-8 max-w-[1100px] text-[clamp(36px,5vw,68px)] font-semibold leading-[1.03] tracking-[-0.04em]"
          parts={[project.title]}
          step={55}
        />
        <div
          className="surge mt-8 flex flex-wrap gap-2"
          style={{
            animationDelay: ".6s",
          }}
        >
          {project.services.map((service) => (
            <span
              className="rounded-full border border-ink/10 px-3.5 py-1.5 text-[13px] font-medium text-ink-soft"
              key={service}
            >
              {service}
            </span>
          ))}
        </div>
      </section>
      <section className="container-x">
        <Reveal variant="scale" className="relative aspect-[4/3] overflow-hidden rounded-[24px] md:aspect-[16/8.5]">
          <ProjectMedia media={project.cover} />
        </Reveal>
      </section>
      <section className="section-y container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-24">
          <div>
            <Reveal as="p" className="eyebrow mb-6">
              Desafio
            </Reveal>
            <div className="grid gap-6">
              {project.challenge.map((paragraph, index) => (
                <Reveal
                  as="p"
                  delay={index * 100}
                  className={
                    index === 0
                      ? "text-[clamp(22px,2.2vw,30px)] font-medium leading-[1.35] tracking-[-0.02em]"
                      : "text-[17px] leading-relaxed text-ink-muted"
                  }
                  key={index}
                >
                  {paragraph}
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={150} className="self-start rounded-[22px] bg-sand p-7">
            {[
              ["Cliente", project.client],
              ["Setor", project.sector],
              ["Local", project.location],
              ["Ano", project.year],
            ]
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div className="flex justify-between gap-4 border-b border-ink/8 py-3 text-[15px] first:pt-0" key={label}>
                  <span className="text-ink-muted">{label}</span>
                  <span className="text-right font-semibold">{value}</span>
                </div>
              ))}
            <div className="pt-4 text-[15px]">
              <span className="text-ink-muted">Entregas</span>
              <p className="mt-1 font-semibold">{project.services.join(" · ")}</p>
            </div>
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noreferrer"
                className="btn-grad mt-6 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[12px] text-[14px] font-semibold"
              >
                {"Visite o site "}
                <ArrowUpRight className="btn-arrow h-4 w-4" />
              </a>
            )}
          </Reveal>
        </div>
      </section>
      <section className="container-x">
        <Reveal as="p" className="eyebrow mb-12">
          Pesquisa e execução
        </Reveal>
        <div className="grid gap-20 md:gap-28">
          {project.research.map((item, index) => (
            <div
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
              key={item.title}
            >
              <div>
                <RevealLines
                  lines={[item.title]}
                  className="text-[clamp(28px,2.8vw,38px)] font-semibold tracking-[-0.03em]"
                />
                <Reveal as="p" delay={150} className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-ink-muted">
                  {item.text}
                </Reveal>
              </div>
              <Reveal variant="scale" className="relative aspect-[4/3] overflow-hidden rounded-[22px]">
                <ProjectMedia media={item.media} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      <section className="section-y container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal as="p" className="eyebrow mb-5">
              Entrega e resultado
            </Reveal>
            <RevealLines lines={["O que foi entregue"]} className="h2-display" />
          </div>
          <div className="grid gap-5 text-[17px] leading-relaxed text-ink-muted lg:pt-12">
            {project.delivery.text.map((paragraph, index) => (
              <Reveal as="p" delay={100 + index * 100} key={index}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal variant="scale" className="relative mt-14 aspect-[4/3] overflow-hidden rounded-[24px] md:aspect-[16/8]">
          <ProjectMedia media={project.delivery.media} />
        </Reveal>
        {project.results && (
          <RevealStagger className="mt-4 grid gap-4 md:grid-cols-3" step={100}>
            {project.results.map((result) => (
              <div className="h-full rounded-[22px] bg-sand p-7" key={result.label}>
                <p className="text-[48px] font-semibold leading-none tracking-[-0.05em] text-brand">{result.value}</p>
                <p className="mt-4 text-[15px] text-ink-muted">{result.label}</p>
              </div>
            ))}
          </RevealStagger>
        )}
      </section>
      {project.testimonial && (
        <section className="container-x pb-24">
          <Reveal className="mx-auto max-w-[900px] rounded-[28px] bg-sand px-7 py-12 text-center md:px-16 md:py-16">
            {project.placeholder && <PlaceholderBadge className="mb-6">Depoimento de exemplo</PlaceholderBadge>}
            <blockquote className="text-[clamp(22px,2.4vw,32px)] font-medium leading-[1.35] tracking-[-0.02em]">
              “{project.testimonial.quote}”
            </blockquote>
            <p className="mt-8 text-[16px] font-semibold">{project.testimonial.name}</p>
            <p className="text-[14px] text-ink-muted">{project.testimonial.role}</p>
          </Reveal>
        </section>
      )}
      <section className="container-x border-t border-ink/8 py-14">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="text-[20px] font-semibold tracking-[-0.02em]">Compartilhe este projeto</p>
          <ProjectShareButtons />
        </div>
      </section>
      <section className="bg-sand">
        <div className="section-y container-x">
          <div className="mb-12 flex items-end justify-between gap-6">
            <RevealLines lines={["Outros projetos"]} className="h2-display" />
            <Link
              to="/projetos"
              className="hidden items-center gap-1 text-[15px] font-semibold text-brand md:inline-flex"
            >
              {"Ver todos "}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-12 md:grid-cols-3 md:gap-5">
            {otherProjects.map((other) => (
              <ProjectCard project={other} height="h-[260px] md:h-[300px]" key={other.slug} />
            ))}
          </div>
        </div>
        <ClosingCtaSection />
      </section>
    </div>
  );
}
