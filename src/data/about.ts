const figmaAsset = (fileName: string) => `/assets/figma/${fileName}`;

export const aboutHero = {
  title: "Conheça quem constrói projetos de verdade",
  description:
    "Na Netuno, acreditamos que tecnologia deve resolver problemas reais. Unimos estratégia, design e desenvolvimento para criar sites e sistemas que ajudam empresas a crescer de forma mais rápida, eficiente e escalável.",
  desktopStats: [
    {
      value: "+2",
      description: "Transformando ideias em produtos digitais",
    },
    {
      value: "+20 projetos",
      description: "Entregues para empresas de diferentes segmentos",
    },
  ],
  images: {
    left: figmaAsset("about-hero-left.png"),
    panelDesktop: figmaAsset("about-hero-panel-desktop.png"),
    panelTablet: figmaAsset("about-hero-panel-tablet.png"),
    panelMobile: figmaAsset("about-hero-panel-mobile.png"),
    right: figmaAsset("about-hero-right.png"),
  },
} as const;

export const aboutStory = {
  title: "Construindo tecnologia que gera resultados para empresas",
  paragraphs: [
    "Mais do que desenvolver sites e sistemas, ajudamos empresas a transformar desafios em oportunidades através da tecnologia.",
    "Cada projeto nasce de uma necessidade real e é desenvolvido de forma personalizada, combinando experiência em UX/UI Design, desenvolvimento front-end e back-end para criar soluções modernas, rápidas e preparadas para crescer.",
    "Acreditamos que um bom produto digital não deve apenas funcionar. Ele deve gerar valor para o negócio, simplificar processos e melhorar a experiência dos usuários.",
  ],
} as const;

export const aboutStats = [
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

export const aboutContentBlocks = [
  {
    title: "Tecnologia desenvolvida para acompanhar a evolução do seu negócio",
    paragraphs: [
      "Empresas mudam, processos evoluem e novas necessidades surgem todos os dias.",
      "Por isso desenvolvemos soluções digitais sob demanda, capazes de acompanhar o crescimento da sua operação sem limitar o potencial do seu negócio.",
      "Cada linha de código é construída pensando em performance, usabilidade e escalabilidade.",
      "Não utilizamos modelos prontos. Criamos produtos digitais que fazem sentido para a realidade de cada cliente.",
    ],
    paragraphGroups: [
      [
        "Empresas mudam, processos evoluem e novas necessidades surgem todos os dias.",
        "Por isso desenvolvemos soluções digitais sob demanda, capazes de acompanhar o crescimento da sua operação sem limitar o potencial do seu negócio.",
      ],
      [
        "Cada linha de código é construída pensando em performance, usabilidade e escalabilidade.",
      ],
      [
        "Não utilizamos modelos prontos. Criamos produtos digitais que fazem sentido para a realidade de cada cliente.",
      ],
    ],
    image: figmaAsset("about-technology.png"),
    imageAlt:
      "Profissional analisando uma interface digital durante o desenvolvimento de tecnologia sob medida",
  },
  {
    title: "Da ideia ao lançamento, cuidamos de todo o processo",
    paragraphs: [
      "Nosso trabalho vai muito além da programação.",
      "Participamos de todas as etapas do projeto, desde a definição da estratégia até a entrega final, garantindo que design, tecnologia e objetivos de negócio caminhem juntos.",
      "Com uma equipe multidisciplinar, oferecemos uma experiência completa para empresas que buscam criar ou modernizar sua presença digital.",
    ],
    paragraphGroups: [
      ["Nosso trabalho vai muito além da programação."],
      [
        "Participamos de todas as etapas do projeto, desde a definição da estratégia até a entrega final, garantindo que design, tecnologia e objetivos de negócio caminhem juntos.",
      ],
      [
        "Com uma equipe multidisciplinar, oferecemos uma experiência completa para empresas que buscam criar ou modernizar sua presença digital.",
      ],
    ],
    image: figmaAsset("about-process.png"),
    imageAlt:
      "Equipe acompanhando as etapas de planejamento e lançamento de um projeto digital",
  },
] as const;

export const aboutStartProject = {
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

export const aboutFinalCta = {
  title: "Seu próximo projeto começa com uma conversa",
  description:
    "Se você precisa de um site moderno, um sistema web personalizado ou quer evoluir uma solução existente, estamos prontos para transformar sua ideia em realidade.",
  background: figmaAsset("about-cta-background.png"),
} as const;
