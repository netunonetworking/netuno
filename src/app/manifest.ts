import type { MetadataRoute } from "next";
import { defaultSeo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: defaultSeo.title,
    short_name: siteConfig.name,
    description: defaultSeo.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F3F2EF",
    theme_color: "#F3F2EF",
    lang: "pt-BR",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
