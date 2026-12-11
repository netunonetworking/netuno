"use client";

import { ProjectMedia } from "@/components/projects/project-media";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import type { Project } from "@/data/projects";
import { useInView } from "@/lib/hooks";
import { Link } from "@/lib/router";

/**
 * Projeto como os componentes de projeto o leem: `Project` mais o campo opcional
 * `placeholder` do design (projeto de exemplo), que `@/data/projects` ainda não declara.
 */
export type ProjectWithPlaceholder = Project & {
  /** Projeto de exemplo: mostra o selo "Exemplo". */
  placeholder?: boolean;
};

export type ProjectCardProps = {
  project: ProjectWithPlaceholder;
  /** Classes de altura da área da imagem. */
  height?: string;
};

export function ProjectCard({
  project,
  height = "h-[280px] sm:h-[340px] md:h-[300px] lg:h-[460px] xl:h-[540px]",
}: ProjectCardProps) {
  const [ref, isInView] = useInView<HTMLAnchorElement>({
    threshold: 0.2,
  });

  return (
    <Link ref={ref} to={`/projetos/${project.slug}`} className={`proj-card group block ${isInView ? "is-in" : ""}`}>
      <div className={`proj-img relative overflow-hidden rounded-[16px] ${height}`}>
        <div className="proj-media h-full w-full">
          <ProjectMedia media={project.cover} />
        </div>
        {project.preview && (
          <div className="proj-scroll" aria-hidden>
            <img src={project.preview} alt="" loading="lazy" decoding="async" />
          </div>
        )}
        <span className="pointer-events-none absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
          ↗
        </span>
      </div>
      <div className="proj-name mt-5 flex items-center gap-2 text-[14px] font-medium text-sand-5">
        {project.client}
        {project.placeholder && <PlaceholderBadge />}
      </div>
      <h3 className="proj-title mt-1.5 max-w-[92%] text-[clamp(20px,1.7vw,25px)] font-semibold leading-[1.25] tracking-[-0.02em] text-ink">
        <span className="title-sweep">{project.title}</span>
      </h3>
    </Link>
  );
}

/** Altura dos cards quando a linha tem um projeto só. */
const singleCardHeight = "h-[280px] sm:h-[380px] md:h-[460px] lg:h-[600px] xl:h-[700px]";

export type ProjectCardGridProps = {
  projects: ProjectWithPlaceholder[];
};

/** Projetos em linhas de dois; o card maior alterna de lado a cada linha. */
export function ProjectCardGrid({ projects }: ProjectCardGridProps) {
  const rows: ProjectWithPlaceholder[][] = [];
  for (let index = 0; index < projects.length; index += 2) {
    rows.push(projects.slice(index, index + 2));
  }

  return (
    <div className="grid gap-14 md:gap-20">
      {rows.map((row, rowIndex) => {
        const columnsClassName =
          row.length === 2
            ? `md:grid-cols-2 ${rowIndex % 2 === 0 ? "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"}`
            : "";
        return (
          <div className={`grid gap-14 md:gap-6 ${columnsClassName}`} key={rowIndex}>
            {row.map((project) => (
              <ProjectCard
                project={project}
                height={row.length === 1 ? singleCardHeight : undefined}
                key={project.slug}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
