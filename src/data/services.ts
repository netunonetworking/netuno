const figmaAsset = (fileName: string) => `/assets/figma/${fileName}`;

export const servicesHero = {
  title: "Tudo em um único lugar",
  description:
    "Agora é a hora de tirarmos o seu projeto do papel e tornar ele mais real do que nunca! Vamos facilitar todo o processo para que você tenha a melhor experiência!",
} as const;

export const serviceCards = [
  {
    eyebrow: "Serviços",
    title: "Institucional",
    description:
      "Apresente sua empresa com um site moderno, profissional e preparado para transmitir confiança desde o primeiro acesso. Desenvolvemos páginas que fortalecem sua marca e transformam visitantes em oportunidades de negócio.",
    image: figmaAsset("services-institucional-desktop.png"),
    mobileImage: figmaAsset("services-institucional-mobile.png"),
  },
  {
    eyebrow: "Serviços",
    title: "Loja virtual",
    description:
      "Criamos experiências de compra intuitivas para ajudar sua empresa a vender mais. Desenvolvemos lojas virtuais rápidas, responsivas e pensadas para oferecer a melhor experiência aos seus clientes.",
    image: figmaAsset("services-loja-virtual-desktop.png"),
    mobileImage: figmaAsset("services-loja-virtual-mobile.png"),
  },
  {
    eyebrow: "Serviços",
    title: "Sistemas Web",
    description:
      "Desenvolvemos sistemas personalizados para automatizar processos, centralizar informações e otimizar a operação da sua empresa. Soluções construídas sob medida para a sua necessidade.",
    image: figmaAsset("services-sistemas-web-desktop.png"),
    mobileImage: figmaAsset("services-sistemas-web-mobile.png"),
  },
  {
    eyebrow: "Serviços",
    title: "Automações",
    description:
      "Elimine tarefas repetitivas e ganhe produtividade com processos automatizados. Integramos ferramentas e criamos fluxos inteligentes para que sua equipe possa focar no que realmente importa.",
    image: figmaAsset("services-automacoes-desktop.png"),
    mobileImage: figmaAsset("services-automacoes-mobile.png"),
  },
] as const;

export const servicesCardIcon = figmaAsset("button-icon-dark.svg");
