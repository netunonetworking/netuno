import type { Metadata } from "next";
import { ServicesPage } from "@/components/services/services-page";
import { siteConfig } from "@/lib/site";

const description =
  "Conheça os serviços da Netuno: sites institucionais, lojas virtuais, sistemas web e automações sob medida para empresas.";

export const metadata: Metadata = {
  title: "Serviços",
  description,
  alternates: {
    canonical: "/servicos",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/servicos",
    title: "Serviços | Netuno",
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
    title: "Serviços | Netuno",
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

export default function ServicosPage() {
  return <ServicesPage />;
}
