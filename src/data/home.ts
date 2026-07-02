export const assetPath = (fileName: string) => `/assets/figma/${fileName}`;

export const navItems = [
  { href: "/portfolio", label: "Portifólio" },
  { href: "/servicos", label: "Serviços" },
  { href: "/quem-somos", label: "Quem somos" },
] as const;

export const clientLogos = [
  {
    src: assetPath("client-tribunal.png"),
    alt: "Tribunal Regional do Trabalho",
  },
  { src: assetPath("client-obraly.png"), alt: "Obraly" },
  { src: assetPath("client-newupware.png"), alt: "NewUpware" },
  { src: assetPath("client-jarvis.png"), alt: "Jarvis" },
  { src: assetPath("client-redacao-brasil.png"), alt: "Redação Brasil" },
  { src: assetPath("client-ktech.png"), alt: "Ktech" },
] as const;

export const featureCards = [
  {
    title: "Design moderno",
    description:
      "Interfaces criadas para fortalecer sua marca e melhorar a experiência do usuário.",
    image: assetPath("feature-design.png"),
  },
  {
    title: "Alta performance",
    description:
      "Sites rápidos, otimizados e preparados para diferentes dispositivos.",
    image: assetPath("feature-performance.png"),
  },
  {
    title: "Foco em resultados",
    description:
      "Projetos pensados para gerar mais contatos, oportunidades e conversões.",
    image: assetPath("feature-results.png"),
  },
] as const;

export const specialties = [
  "Institucional",
  "Landing Page",
  "Automações",
  "Vendas",
  "SEO",
  "Otimização",
  "Responsividade",
  "Suporte",
  "Manunteção",
] as const;

export const portfolioProjects = [
  {
    title: "Redação Brasil",
    description: "Software de correção automáticas de redações com IA.",
    image: assetPath("portfolio-redacao-brasil.png"),
  },
  {
    title: "3CContabilidade",
    description: "Plataforma de gestão de contabilidade da sua empresa.",
    image: assetPath("portfolio-3c-contabilidade.png"),
  },
  {
    title: "Ktech",
    description: "Site de prestações de serviços para empresas públicas.",
    image: assetPath("portfolio-ktech.png"),
  },
  {
    title: "Trabalha Brasil",
    description:
      "Uma das maiores plataforma de emprego do Brasil que une candidatos e empresas.",
    image: assetPath("portfolio-trabalha-brasil.png"),
  },
  {
    title: "NewUpware",
    description: "Plataforma de vendas de produtos solares e tecnológicos.",
    image: assetPath("portfolio-newupware.png"),
  },
  {
    title: "Jarvis",
    description: "Deixe sua jornada dia a dia mais fácil com a IA de advogado.",
    image: assetPath("portfolio-jarvis.png"),
  },
  {
    title: "Obraly",
    description: "Sistema de gestão completa de obras para estados públicos.",
    image: assetPath("portfolio-obraly.png"),
  },
] as const;

export const processSteps = [
  {
    icon: assetPath("process-step-1.svg"),
    eyebrow: "1º Etapa",
    title: "Descoberta",
    description: "Entendemos seu negócio, seus desafios e seus objetivos",
  },
  {
    icon: assetPath("process-step-2.svg"),
    eyebrow: "2º Etapa",
    title: "Planejamento",
    description:
      "Estruturamos funcionalidades, fluxos e a melhor solução para o projeto.",
  },
  {
    icon: assetPath("process-step-3.svg"),
    eyebrow: "3º Etapa",
    title: "Design",
    description: "Criamos a experiência visual e a interface do produto.",
  },
  {
    icon: assetPath("process-step-4.svg"),
    eyebrow: "4º Etapa",
    title: "Desenvolvimento",
    description:
      "Transformamos o projeto em uma solução funcional através de código.",
  },
  {
    icon: assetPath("process-step-5.svg"),
    eyebrow: "5º Etapa",
    title: "Lançamento e Evolução",
    description:
      "Publicamos o projeto e continuamos oferecendo suporte e melhorias.",
  },
] as const;

export const faqs = [
  {
    question: "Quanto custa um projeto?",
    answer:
      "O investimento depende do escopo, prazos, funcionalidades e nível de personalização. Depois de entender seu objetivo, montamos uma proposta sob medida.",
  },
  {
    question: "Vocês fazem apenas sites?",
    answer:
      "Não. A Netuno também desenvolve sistemas web, landing pages, automações, plataformas internas e soluções digitais personalizadas.",
  },
  {
    question: "Em quanto tempo o projeto fica pronto?",
    answer:
      "O prazo varia conforme a complexidade. Projetos menores podem avançar rapidamente, enquanto sistemas completos passam por etapas de descoberta, design, desenvolvimento e validação.",
  },
  {
    question: "Vocês fazem manutenção?",
    answer:
      "Sim. Podemos acompanhar a evolução do produto, aplicar melhorias, corrigir pontos técnicos e manter a solução funcionando com estabilidade.",
  },
  {
    question: "Meu site atual pode ser atualizado?",
    answer:
      "Sim. Avaliamos a estrutura atual e indicamos se vale evoluir o projeto existente ou criar uma nova base mais moderna e performática.",
  },
  {
    question: "Vocês desenvolvem projetos personalizados?",
    answer:
      "Sim. Cada projeto é planejado conforme o negócio, a operação, o público e os objetivos de crescimento da empresa.",
  },
  {
    question: "Como funciona o processo de contratação?",
    answer:
      "Começamos com uma conversa, entendemos o desafio, definimos escopo e proposta. Após aprovação, seguimos para planejamento, design, desenvolvimento e lançamento.",
  },
] as const;

export const testimonialCards = [
  {
    quote: "Design e desenvolvimento no mesmo nível!",
    author: "Marina Costa",
    logo: assetPath("testimonial-obraly-logo.png"),
    logoAlt: "Obraly",
  },
  {
    quote:
      "Equipe técnica extremamente competente. Tudo maravilhoso só agradecer!",
    author: "Thiago Almeida",
    logo: assetPath("testimonial-redacao-logo.png"),
    logoAlt: "Redação Brasil",
  },
  {
    quote: "Parceiros em todas as etapas!",
    author: "Camila Santos",
    logo: assetPath("testimonial-jarvis-logo.png"),
    logoAlt: "Jarvis",
  },
] as const;
