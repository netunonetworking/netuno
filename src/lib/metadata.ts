import type { Metadata } from "next";
import { getSeoForPath } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url).replace(/\/+$/, "");

/** Metadados de uma rota a partir do mapa de SEO do design. */
export function metadataForPath(path: string): Metadata {
  const { title, description } = getSeoForPath(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: siteConfig.name,
      url: path,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
