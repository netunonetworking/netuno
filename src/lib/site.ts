export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://netunotech.com";

const defaultWhatsappUrl =
  "https://wa.me/554187444619?text=Ol%C3%A1!%20Gostaria%20de%20entender%20como%20a%20Netuno%20pode%20ajudar%20minha%20empresa.";

export const siteConfig = {
  name: "Netuno",
  shortName: "Netuno",
  url: siteUrl,
  title: "Netuno | Sites e sistemas web sob medida",
  description:
    "A Netuno desenvolve sites modernos, sistemas web personalizados e soluções digitais rápidas para empresas que precisam crescer com tecnologia.",
  locale: "pt_BR",
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL || defaultWhatsappUrl,
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://www.instagram.com/netunotech",
  tiktokUrl: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
};

export const mainRoutes = [
  {
    href: "/portfolio",
    label: "Portifólio",
    description: "Projetos digitais criados pela Netuno.",
    sitemap: false,
  },
  {
    href: "/servicos",
    label: "Serviços",
    description: "Sites, sistemas web, landing pages e automações.",
    sitemap: false,
  },
  {
    href: "/quem-somos",
    label: "Quem somos",
    description: "Conheça a equipe e a forma de trabalho da Netuno.",
    sitemap: false,
  },
  {
    href: "/termos-de-uso",
    label: "Termos de uso",
    description: "Termos de uso e políticas do site da Netuno.",
    sitemap: false,
  },
] as const;
