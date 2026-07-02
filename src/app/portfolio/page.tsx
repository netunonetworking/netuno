import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio/portfolio-page";
import { portfolioGallery } from "@/data/portfolio";
import { siteConfig } from "@/lib/site";

const title = "Portifólio | Netuno";
const description =
  "Conheça projetos de sites, sistemas web e soluções digitais desenvolvidos pela Netuno para diferentes negócios.";
const url = `${siteConfig.url}/portfolio`;

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}${portfolioGallery[0].image}`,
        width: 1248,
        height: 1362,
        alt: "Projeto Trabalha Brasil desenvolvido pela Netuno",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteConfig.url}${portfolioGallery[0].image}`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PortfolioRoute() {
  return <PortfolioPage />;
}
