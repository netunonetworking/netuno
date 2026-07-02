import type { Metadata } from "next";
import { TermsPage } from "@/components/terms/terms-page";
import { siteConfig } from "@/lib/site";

const title = "Termos de uso | Netuno";
const description =
  "Leia os termos de uso do site e dos serviços digitais oferecidos pela Netuno.";
const url = `${siteConfig.url}/termos-de-uso`;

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
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsRoute() {
  return <TermsPage />;
}
