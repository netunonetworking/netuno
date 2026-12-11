import { getProjectBySlug } from "@/data/projects";
import { getSolutionBySlug } from "@/data/solutions";

/** Título e descrição de uma página (metadados e Open Graph). */
export type SeoEntry = {
  title: string;
  description: string;
};

export const defaultSeo: SeoEntry = {
  title: "Netuno | Sites, sistemas e IA para o seu negócio crescer",
  description: "Landing pages, sites, e-commerce, sistemas sob medida e IA para negócios que querem crescer. Estúdio de design e tecnologia em Curitiba, PR.",
};

/** SEO das rotas fixas, indexado pelo caminho. */
export const seoByPath: Partial<Record<string, SeoEntry>> = {
  "/": defaultSeo,
  "/solucoes": {
    title: "Soluções de ponta a ponta: sites, e-commerce, sistemas e IA | Netuno",
    description: "Do diagnóstico ao resultado: landing pages, sites, e-commerce, sistemas sob medida e IA, com um time só.",
  },
  "/projetos": {
    title: "Projetos: sites, lojas, sistemas e IA | Netuno",
    description: "Projetos da Netuno: landing pages, sites, lojas virtuais, sistemas e automações com IA ligados a resultados de negócio.",
  },
  "/sobre": {
    title: "Sobre a Netuno: design e tecnologia em um só time | Netuno",
    description: "Três sócios especialistas em UI/UX, front-end e back-end cuidando do seu projeto do primeiro rascunho ao crescimento.",
  },
  "/contato": {
    title: "Fale com um especialista | Netuno",
    description: "Conte o seu momento e agende um diagnóstico gratuito com um especialista da Netuno. Sem compromisso.",
  },
  "/privacidade": {
    title: "Política de Privacidade | Netuno",
    description: "Como a Netuno coleta, usa e protege os seus dados, conforme a LGPD.",
  },
  "/cookies": {
    title: "Política de Cookies | Netuno",
    description: "Quais cookies o site da Netuno usa, para que servem, quanto tempo duram e como você controla cada um deles.",
  },
};

export const notFoundSeo: SeoEntry = {
  title: "Página não encontrada | Netuno",
  description: defaultSeo.description,
};

/** SEO de qualquer caminho: rotas fixas, páginas de solução e de projeto, ou a página 404. */
export function getSeoForPath(path: string): SeoEntry {
  const staticSeo = seoByPath[path];
  if (staticSeo) return staticSeo;

  const solutionMatch = path.match(/^\/solucoes\/([^/]+)$/);
  if (solutionMatch) {
    const solution = getSolutionBySlug(solutionMatch[1]);
    if (solution) {
      return {
        title: solution.seoTitle,
        description: solution.subtitle,
      };
    }
  }

  const projectMatch = path.match(/^\/projetos\/([^/]+)$/);
  if (projectMatch) {
    const project = getProjectBySlug(projectMatch[1]);
    if (project) {
      return {
        title: `${project.title} | Netuno`,
        description: project.summary,
      };
    }
  }

  return notFoundSeo;
}
