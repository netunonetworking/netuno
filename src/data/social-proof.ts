/** Número de destaque da empresa, animado com contagem (`CountUp`). */
export type CompanyStat = {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
  /** Nome de ícone aceito por `NamedIcon`. */
  icon: string;
};

/** Avaliação pública de um cliente (ex.: nota no Google). */
export type RatingHighlight = {
  client: string;
  score: string;
  count: number;
  source: string;
};

/** Depoimento de cliente. `role` vazio significa que só a empresa é exibida. */
export type ClientTestimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Caminho público da foto. */
  photo: string;
};

export const vitoriaPhotoUrl = "/assets/time/vitoria.jpg";

export const josiasPhotoUrl = "/assets/time/josias.jpg";

export const michaelPhotoUrl = "/assets/time/michael.jpg";

export const companyStats: CompanyStat[] = [
  {
    value: 3,
    suffix: "",
    prefix: "",
    label: "sócios especialistas em design, front-end e back-end",
    icon: "users",
  },
  {
    value: 20,
    suffix: "",
    prefix: "+",
    label: "projetos entregues, de apps a plataformas",
    icon: "layers",
  },
  {
    value: 11,
    suffix: "",
    prefix: "+",
    label: "soluções sob o mesmo teto, da landing page à IA",
    icon: "globe",
  },
  {
    value: 1500,
    suffix: "",
    prefix: "+",
    label: "telas e estados desenhados para o Trabalha Brasil",
    icon: "layout",
  },
  {
    value: 100,
    suffix: "%",
    prefix: "",
    label: "design e código próprios, nada de modelo pronto",
    icon: "code",
  },
];

export const googleRatingHighlight: RatingHighlight = {
  client: "NewUpware",
  score: "5.0",
  count: 48,
  source: "Google",
};

export const clientTestimonials: ClientTestimonial[] = [
  {
    quote: "Precisávamos melhorar a experiência de quem usa nossa plataforma todos os dias. O time da Netuno foi muito parceiro nesse processo.",
    name: "Vitória Oliveira",
    role: "",
    company: "Trabalha Brasil",
    photo: vitoriaPhotoUrl,
  },
  {
    quote: "O grande desafio era simplificar tanta informação sem perder o que era importante para o produtor. Ficamos muito satisfeitos com o resultado.",
    name: "Josias Miguel",
    role: "CEO",
    company: "Agrofly",
    photo: josiasPhotoUrl,
  },
  {
    quote: "Foi muito bom trabalhar com uma equipe que questiona, sugere e pensa no produto junto com a gente, não só no design.",
    name: "Michael Albuquerque",
    role: "",
    company: "Redação Brasil",
    photo: michaelPhotoUrl,
  },
];
