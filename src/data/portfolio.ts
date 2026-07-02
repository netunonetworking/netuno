const figmaAsset = (fileName: string) => `/assets/figma/${fileName}`;

export const portfolioHero = {
  title: "Nosso portifólio",
  ctaLabel: "Ver todos os projetos",
  description:
    "Sites e sistemas que não são apenas bonitos, são feito para uma experiência perfeita e incrível para o seus clientes..",
} as const;

export const portfolioStats = [
  {
    value: "+20",
    label: "Projetos entregues",
  },
  {
    value: "+2 anos",
    label: "De experiência",
  },
  {
    value: "98%",
    label: "De aprovação dos clientes",
  },
] as const;

export const portfolioIntroParagraphs = [
  "Mais do que desenvolver sites e sistemas, ajudamos empresas a transformar desafios em oportunidades através da tecnologia.",
  "Cada projeto nasce de uma necessidade real e é desenvolvido de forma personalizada, combinando experiência em UX/UI Design, desenvolvimento front-end e back-end para criar soluções modernas, rápidas e preparadas para crescer.",
  "Acreditamos que um bom produto digital não deve apenas funcionar. Ele deve gerar valor para o negócio, simplificar processos e melhorar a experiência dos usuários.",
] as const;

export const portfolioGallery = [
  {
    title: "Trabalha Brasil",
    description:
      "Plataforma de vagas que conecta empresas e profissionais em escala nacional.",
    image: figmaAsset("portfolio-gallery-trabalha-brasil.png"),
  },
  {
    title: "NewUpware",
    description:
      "Experiência digital para venda e apresentação de produtos solares e tecnológicos.",
    image: figmaAsset("portfolio-gallery-newupware.png"),
  },
  {
    title: "KTech",
    description:
      "Site institucional para comunicar soluções digitais e serviços especializados.",
    image: figmaAsset("portfolio-gallery-ktech.png"),
  },
  {
    title: "Obraly",
    description:
      "Sistema web para gestão de obras com foco em operação, dados e controle.",
    image: figmaAsset("portfolio-gallery-obraly.png"),
  },
  {
    title: "Redação Brasil",
    description:
      "Solução educacional para correção e acompanhamento de redações online.",
    image: figmaAsset("portfolio-gallery-redacao-brasil.png"),
  },
  {
    title: "Jarvis",
    description:
      "Produto digital para simplificar rotinas jurídicas com tecnologia e IA.",
    image: figmaAsset("portfolio-gallery-jarvis.png"),
  },
  {
    title: "Planntas",
    description:
      "Experiência web para transformar ambientes com plantas e soluções naturais.",
    image: figmaAsset("portfolio-gallery-planntas.png"),
  },
  {
    title: "3C Contabilidade",
    description:
      "Interface digital para organizar informações e facilitar a gestão contábil.",
    image: figmaAsset("portfolio-gallery-3c-contabilidade.png"),
  },
] as const;

export const portfolioStartProject = {
  title: "Seu próximo projeto pode começar hoje",
  avatars: [
    {
      src: figmaAsset("about-avatar-1.png"),
      alt: "Cliente da Netuno",
    },
    {
      src: figmaAsset("about-avatar-2.png"),
      alt: "Cliente da Netuno",
    },
    {
      src: figmaAsset("about-avatar-3.png"),
      alt: "Cliente da Netuno",
    },
    {
      src: figmaAsset("about-avatar-4.png"),
      alt: "Cliente da Netuno",
    },
  ],
  arrow: figmaAsset("about-arrow-up-right.svg"),
} as const;
