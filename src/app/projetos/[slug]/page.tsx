import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailRoute } from "@/components/projects/project-detail-route";
import { getProjectBySlug, projects } from "@/data/projects";
import { metadataForPath } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return metadataForPath(`/projetos/${slug}`);
}

export default async function Page({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  if (!getProjectBySlug(slug)) notFound();
  return <ProjectDetailRoute slug={slug} />;
}
