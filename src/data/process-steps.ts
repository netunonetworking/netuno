/** Ícone desenhado de cada etapa da jornada (ver `JourneyStageIcon`). */
export type ProcessStepShape = "star" | "pencil" | "hex" | "waves";

/** Etapa da jornada "como trabalhamos" da home. */
export type ProcessStep = {
  n: number;
  title: string;
  desc: string;
  to: string;
  shape: ProcessStepShape;
};

export const processSteps: ProcessStep[] = [
  {
    n: 1,
    title: "Diagnóstico",
    desc: "Entendemos o seu negócio, o seu cliente e onde a tecnologia vai gerar mais resultado.",
    to: "/contato",
    shape: "star",
  },
  {
    n: 2,
    title: "Projeto",
    desc: "Desenhamos a solução, com estrutura, textos e interface aprovados por você antes do código.",
    to: "/solucoes",
    shape: "pencil",
  },
  {
    n: 3,
    title: "Construção",
    desc: "Desenvolvemos, testamos e publicamos o site, a loja, o sistema ou a automação.",
    to: "/solucoes/sistemas",
    shape: "hex",
  },
  {
    n: 4,
    title: "Crescimento",
    desc: "Medimos, ajustamos e evoluímos junto com você depois do lançamento.",
    to: "/solucoes/ia",
    shape: "waves",
  },
];
