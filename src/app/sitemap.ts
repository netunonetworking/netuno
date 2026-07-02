import type { MetadataRoute } from "next";
import { portfolioGallery } from "@/data/portfolio";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${siteConfig.url}/assets/figma/process-image.png`,
        `${siteConfig.url}/assets/figma/cta-background.png`,
      ],
    },
    {
      url: `${siteConfig.url}/quem-somos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${siteConfig.url}/assets/figma/about-hero-left.png`,
        `${siteConfig.url}/assets/figma/about-hero-panel-desktop.png`,
        `${siteConfig.url}/assets/figma/about-technology.png`,
        `${siteConfig.url}/assets/figma/about-process.png`,
      ],
    },
    {
      url: `${siteConfig.url}/servicos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        `${siteConfig.url}/assets/figma/services-institucional-desktop.png`,
        `${siteConfig.url}/assets/figma/services-loja-virtual-desktop.png`,
        `${siteConfig.url}/assets/figma/services-sistemas-web-desktop.png`,
        `${siteConfig.url}/assets/figma/services-automacoes-desktop.png`,
      ],
    },
    {
      url: `${siteConfig.url}/portfolio`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: portfolioGallery.map(
        (project) => `${siteConfig.url}${project.image}`,
      ),
    },
    {
      url: `${siteConfig.url}/termos-de-uso`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
