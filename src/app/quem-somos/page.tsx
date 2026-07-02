import type { Metadata } from "next";
import { AboutPage } from "@/components/about/about-page";
import { siteConfig } from "@/lib/site";

const description =
  "Conheça a Netuno, a equipe que cria sites modernos, sistemas web personalizados e produtos digitais sob medida para empresas.";

export const metadata: Metadata = {
  title: "Quem somos",
  description,
  alternates: {
    canonical: "/quem-somos",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/quem-somos",
    title: "Quem somos | Netuno",
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Netuno - sites e sistemas web sob medida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quem somos | Netuno",
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function QuemSomosPage() {
  return <AboutPage />;
}
