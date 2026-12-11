"use client";

import { ProjectDetailPage } from "@/components/projects/project-detail-page";
import { getProjectBySlug } from "@/data/projects";

/** Busca o projeto no cliente para manter os dados fora do payload do servidor. */
export function ProjectDetailRoute({ slug }: { slug: string }) {
  const project = getProjectBySlug(slug);
  if (!project) return null;
  return <ProjectDetailPage project={project} key={slug} />;
}
