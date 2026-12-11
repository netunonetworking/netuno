import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { solutions } from "@/data/solutions";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    images?: string[],
  ): MetadataRoute.Sitemap[number] => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(images?.length ? { images: images.map((image) => `${siteUrl}${image}`) } : {}),
  });

  return [
    page("/", 1, "weekly"),
    page("/solucoes", 0.9, "monthly"),
    ...solutions.map((solution) => page(`/solucoes/${solution.slug}`, 0.85, "monthly")),
    page("/projetos", 0.85, "monthly"),
    ...projects.map((project) =>
      page(`/projetos/${project.slug}`, 0.7, "monthly", [`/assets/projetos/${project.slug}/capa.jpg`]),
    ),
    page("/sobre", 0.8, "monthly"),
    page("/contato", 0.8, "yearly"),
    page("/privacidade", 0.3, "yearly"),
    page("/cookies", 0.3, "yearly"),
  ];
}
