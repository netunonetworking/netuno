import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { siteUrl } from "@/lib/metadata";
import { defaultSeo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteConfig.name,
  title: defaultSeo.title,
  description:
    "Netuno: sites, landing pages, e-commerce, sistemas sob medida e IA para negócios que querem crescer. Curitiba, PR.",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F3F2EF",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.company.tradeName,
  taxID: siteConfig.company.cnpj,
  url: siteConfig.url,
  description: "Sites, landing pages, e-commerce, sistemas sob medida e IA para negócios que querem crescer.",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.company.street}, ${siteConfig.company.complement}`,
    addressLocality: "Curitiba",
    addressRegion: "PR",
    postalCode: siteConfig.company.cep,
    addressCountry: "BR",
  },
  areaServed: "BR",
  sameAs: [siteConfig.socials.instagram, siteConfig.socials.youtube],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <AppShell>{children}</AppShell>
        <script
          type="application/ld+json"
          // JSON-LD da empresa, igual ao do design
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}

