/** Sócio da Netuno exibido na página Sobre. */
export type TeamMember = {
  name: string;
  initials: string;
  role: string;
  bio: string;
  linkedin: string;
  /** Caminho público da foto. */
  photo: string;
};

export const othavioPhotoUrl = "/assets/time/othavio.jpg";

export const matheusPhotoUrl = "/assets/time/matheus.jpg";

export const carlosPhotoUrl = "/assets/time/carlos.jpg";

export const teamMembers: TeamMember[] = [
  {
    name: "Othavio Nogueira",
    initials: "ON",
    role: "Sócio · Engenheiro Backend",
    bio: "Engenheiro backend. Cuida das regras de negócio dos sistemas e modela como os pagamentos e as integrações vão funcionar.",
    linkedin: "https://linkedin.com/in/othaviolr",
    photo: othavioPhotoUrl,
  },
  {
    name: "Matheus Lima",
    initials: "ML",
    role: "Sócio · UI/UX design",
    bio: "Designer de interfaces. Transforma objetivos de negócio em telas claras, bonitas e fáceis de usar.",
    linkedin: "https://www.linkedin.com/in/matheuslimaux/",
    photo: matheusPhotoUrl,
  },
  {
    name: "Carlos Grochocki",
    initials: "CG",
    role: "Sócio · Front-end",
    bio: "Desenvolvedor front-end. Leva o design para o código com animação, performance e atenção a cada detalhe.",
    linkedin: "https://www.linkedin.com/in/carlos-grochocki/",
    photo: carlosPhotoUrl,
  },
];
