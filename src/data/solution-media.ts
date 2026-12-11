import { ervarioProduct, trabalhaBrasilNotebook } from "@/data/project-images";
import { getProjectBySlug, type Project } from "@/data/projects";

/** Foto usada em uma solução (card da listagem ou topo da página). */
export type SolutionMedia = {
  image: string;
  alt: string;
  /** Valor de `object-position` da imagem. */
  pos: string;
};

/** Mídias e projetos relacionados de uma solução. */
export type SolutionMediaSet = {
  card?: SolutionMedia;
  hero?: SolutionMedia;
  /** Slugs de projetos exibidos em "Projetos selecionados". */
  related: string[];
};

/**
 * Monta a mídia de uma solução a partir de uma imagem de projeto.
 * Retorna `undefined` se o projeto não existe ou se `pickImage` não encontra imagem.
 */
export const solutionMediaFromProject = (
  projectSlug: string,
  pickImage: (project: Project) => string | undefined,
  alt: string,
  pos: string,
): SolutionMedia | undefined => {
  const project = getProjectBySlug(projectSlug);
  const image = project ? pickImage(project) : undefined;
  if (!image) return undefined;
  return {
    image,
    alt,
    pos,
  };
};

/** Mídias por slug de solução. */
export const solutionMediaBySlug: Partial<Record<string, SolutionMediaSet>> = {
  "landing-pages": {
    card: solutionMediaFromProject(
      "newupware",
      (project) => project.cover.image,
      "Landing page da NewUpware em um monitor diante de placas solares",
      "center 60%",
    ),
    hero: solutionMediaFromProject(
      "newupware",
      (project) => project.research[0]?.media?.image,
      "Landing page da NewUpware aberta em um tablet",
      "center 30%",
    ),
    related: ["newupware", "redacao-brasil"],
  },
  sites: {
    card: solutionMediaFromProject(
      "trabalha-brasil",
      (project) => project.cover.image,
      "Site do Trabalha Brasil no notebook e no celular",
      "center top",
    ),
    hero: solutionMediaFromProject(
      "trabalha-brasil",
      () => trabalhaBrasilNotebook,
      "Site do Trabalha Brasil em um notebook",
      "center 40%",
    ),
    related: ["trabalha-brasil", "newupware"],
  },
  "e-commerce": {
    card: solutionMediaFromProject(
      "ervario",
      (project) => project.cover.image,
      "Loja virtual da Ervário, de cosméticos naturais",
      "center top",
    ),
    hero: solutionMediaFromProject(
      "ervario",
      () => ervarioProduct,
      "Página do Creme Facial Cupuaçu na loja Ervário",
      "center",
    ),
    related: ["ervario", "snap-pix"],
  },
  sistemas: {
    card: solutionMediaFromProject(
      "agrofly",
      (project) => project.research[0]?.media?.image,
      "Dashboard do sistema Agrofly em um notebook",
      "center 60%",
    ),
    hero: solutionMediaFromProject(
      "agrofly",
      (project) => project.research[0]?.media?.image,
      "Dashboard do sistema Agrofly em um notebook",
      "center 62%",
    ),
    related: ["agrofly", "bagre-cam"],
  },
  ia: {
    related: ["trabalha-brasil", "redacao-brasil"],
  },
};
