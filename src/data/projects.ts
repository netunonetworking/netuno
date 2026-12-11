import { getProjectImage } from "@/data/project-images";

/** Tipo de mockup ilustrado (ver `MockupByKind`), usado quando não há imagem. */
export type MockupKind =
  | "landing"
  | "site"
  | "store"
  | "checkout"
  | "orders"
  | "dashboard"
  | "agenda"
  | "kanban"
  | "crm"
  | "chat"
  | "flow";

/** Fundo atrás do mockup (chaves de `mediaToneBackgrounds`). */
export type MediaTone = "brand" | "night" | "sand" | "mist" | "violet" | "ink";

/**
 * Mídia de projeto: a imagem, quando existe; senão o mockup `mock` sobre o fundo `tone`.
 * É o formato aceito por `ProjectMedia`.
 */
export type ProjectMediaItem = {
  image?: string;
  mock: MockupKind;
  tone: MediaTone;
  alt?: string;
  /** Valor de `object-position` da imagem. */
  pos?: string;
};

export type ProjectResearchItem = {
  title: string;
  text: string;
  media: ProjectMediaItem;
};

export type ProjectDelivery = {
  text: string[];
  media: ProjectMediaItem;
};

export type ProjectResult = {
  value: string;
  label: string;
};

/** Projeto do portfólio (listagem, página de detalhe e destaques da home). */
export type Project = {
  slug: string;
  /** Aparece nos destaques da home. */
  home?: boolean;
  /** Tira de imagem exibida no hover do card. */
  preview?: string;
  client: string;
  sector: string;
  location: string;
  year?: string;
  services: string[];
  title: string;
  summary: string;
  website?: string;
  cover: ProjectMediaItem;
  challenge: string[];
  research: ProjectResearchItem[];
  delivery: ProjectDelivery;
  results?: ProjectResult[];
};

export const recentProjects: Project[] = [
  {
    slug: "bagre-cam",
    home: true,
    preview: getProjectImage("bagre-cam", "tira"),
    client: "Bagre Cam",
    sector: "Esporte amador",
    location: "Brasil",
    year: "2026",
    services: ["Produto digital", "Sistema sob medida", "UX/UI Design"],
    title: "Replays da pelada no celular, com um botão na lateral da quadra",
    summary: "Uma câmera atrás do gol, um botão na lateral e o vídeo do lance no celular dos jogadores.",
    website: "https://bagrecam.com.br",
    cover: {
      pos: "center top",
      image: getProjectImage("bagre-cam", "capa"),
      mock: "dashboard",
      tone: "ink",
      alt: "Página inicial do Bagre Cam: jogue, faça seu lance e receba o vídeo",
    },
    challenge: [
      "Na pelada, o lance bonito acontece e se perde: ninguém está filmando na hora certa, e quem filma deixa de jogar.",
      "A proposta do Bagre Cam é manter a câmera gravando o jogo inteiro e guardar só o que importa. Quando alguém aperta o botão, o sistema corta os segundos anteriores e publica o replay para o time.",
    ],
    research: [
      {
        title: "Captura e corte",
        text: "Um agente instalado na quadra grava sem parar. O aperto do botão gera o clipe do lance com os segundos que vieram antes, sem ninguém precisar editar vídeo depois do jogo.",
        media: {
          image: getProjectImage("bagre-cam", "r1"),
          mock: "flow",
          tone: "sand",
          alt: "Seção do site do Bagre Cam com os quatro passos: jogar, fazer o lance, apertar o botão e ver no celular",
        },
      },
      {
        title: "Lobby da quadra",
        text: "Os jogadores abrem o lobby pelo QR Code da quadra e veem os replays chegando, com o card “gerando…” enquanto o vídeo fica pronto, e as opções de baixar e compartilhar.",
        media: {
          image: getProjectImage("bagre-cam", "r2"),
          mock: "chat",
          tone: "night",
          alt: "Replay vertical aberto no celular, pronto para salvar, mandar no grupo ou postar",
        },
      },
    ],
    delivery: {
      text: [
        "O sistema foi dividido em partes com contratos claros entre elas, para que design, front-end e back-end andassem ao mesmo tempo: o agente de captura, a API com banco Postgres e o lobby web.",
        "O trabalho segue em etapas: primeiro a demo, para validar a experiência numa partida real; depois a operação 24/7 na quadra, a nuvem e os planos para quadras e jogadores.",
      ],
      media: {
        image: getProjectImage("bagre-cam", "entrega"),
        mock: "kanban",
        tone: "night",
        alt: "Linha do tempo com as cinco etapas do Bagre Cam",
      },
    },
    results: [
      {
        value: "1 botão",
        label: "para salvar o lance",
      },
      {
        value: "QR Code",
        label: "abre o lobby da quadra",
      },
      {
        value: "5 etapas",
        label: "da demo à expansão",
      },
    ],
  },
  {
    slug: "snap-pix",
    home: true,
    preview: getProjectImage("snap-pix", "tira"),
    client: "Snap Pix",
    sector: "Pequenos negócios",
    location: "Brasil",
    year: "2026",
    services: ["Produto SaaS", "UX/UI Design", "Pagamentos Pix"],
    title: "QR Code Pix com valor para cada produto do pequeno negócio",
    summary: "Gerador grátis de Pix com valor, catálogo por link e folhas A4 prontas para imprimir no balcão.",
    cover: {
      pos: "center top",
      image: getProjectImage("snap-pix", "capa"),
      mock: "checkout",
      tone: "ink",
      alt: "Página inicial do Snap Pix com o QR do Açaí da Praça e o catálogo no celular",
    },
    challenge: [
      "Feirantes, barbeiros e pequenos comércios recebem quase tudo por Pix, mas o cliente ainda digita chave e valor na hora de pagar. Cada erro vira fila, conversa e conferência.",
      "O desafio era dar a cada produto o próprio QR Code, com o valor já preenchido, sem maquininha, sem taxa por venda e sem o dinheiro passar por intermediário.",
    ],
    research: [
      {
        title: "Gerador sem cadastro",
        text: "Qualquer pessoa gera o QR Code Pix e o Pix Copia e Cola com valor direto no navegador. A conta só é pedida para salvar o catálogo, compartilhar o link ou exportar o A4.",
        media: {
          image: getProjectImage("snap-pix", "r1"),
          mock: "checkout",
          tone: "sand",
          alt: "Gerador grátis do Snap Pix com QR Code, Pix Copia e Cola e valor de R$ 100,00",
        },
      },
      {
        title: "Catálogo e material impresso",
        text: "Os produtos viram um catálogo por link e folhas A4 com um QR Code por item. Como o Pix é estático, o material impresso continua funcionando mesmo sem o Snap Pix.",
        media: {
          image: getProjectImage("snap-pix", "r2"),
          mock: "store",
          tone: "mist",
          alt: "Kit A4 do Snap Pix com o QR Code de cada produto para imprimir",
        },
      },
    ],
    delivery: {
      text: [
        "Planos simples: Free com até 10 produtos, Pro mensal e anual, e um passe sazonal de 90 dias para quem vende em feira e temporada.",
        "O pagamento vai direto do banco do cliente para a chave do lojista. O Snap Pix só gera o código, não guarda dinheiro e não cobra taxa por venda.",
      ],
      media: {
        image: getProjectImage("snap-pix", "entrega"),
        mock: "dashboard",
        tone: "ink",
        alt: "Planos Free, Pro e Passe sazonal do Snap Pix",
      },
    },
    results: [
      {
        value: "R$ 0",
        label: "de taxa por venda",
      },
      {
        value: "10",
        label: "produtos grátis no plano Free",
      },
      {
        value: "R$ 19,90",
        label: "por mês no plano Pro",
      },
    ],
  },
  {
    slug: "ervario",
    preview: getProjectImage("ervario", "tira"),
    client: "Ervário",
    sector: "Cosméticos naturais",
    location: "Brasil",
    year: "2026",
    services: ["E-commerce", "UX/UI Design", "Checkout com Pix"],
    title: "Uma loja de cosméticos naturais com a calma de uma bancada de fórmulas",
    summary: "Loja virtual completa, da vitrine ao checkout com Pix, para uma marca de cuidados com ingredientes brasileiros.",
    cover: {
      pos: "center top",
      image: getProjectImage("ervario", "capa"),
      mock: "store",
      tone: "sand",
      alt: "Página inicial da loja Ervário com o lançamento do Sérum Concentrado Buriti",
    },
    challenge: [
      "A Ervário faz poucas fórmulas, com ingredientes de origem brasileira como pracaxi, buriti, cupuaçu e priprioca. A loja precisava passar essa calma e esse cuidado, sem a cara de vitrine lotada de promoção.",
      "Ao mesmo tempo, comprar tinha que ser simples: achar o produto certo para o tipo de pele, entender o que tem dentro e pagar em poucos passos, no computador ou no celular.",
    ],
    research: [
      {
        title: "Catálogo que ajuda a escolher",
        text: "Os produtos se organizam por linha (rosto, corpo e mãos, cabelos e fragrâncias) e podem ser filtrados por tipo de pele e necessidade. A busca também entende ingredientes, como buriti ou priprioca.",
        media: {
          image: getProjectImage("ervario", "r1"),
          mock: "store",
          tone: "sand",
          alt: "Catálogo da Ervário com filtros por tipo de pele e necessidade",
        },
      },
      {
        title: "Página de produto que explica",
        text: "Cada produto mostra para quem é indicado, os ingredientes principais e o modo de uso, com galeria de fotos e o botão de compra sempre à mão. Frete grátis acima de um valor e rotinas montadas com desconto ajudam a aumentar o ticket.",
        media: {
          image: getProjectImage("ervario", "r2"),
          mock: "store",
          tone: "night",
          alt: "Página do Creme Facial Cupuaçu com preço, indicação e botão de compra",
        },
      },
    ],
    delivery: {
      text: [
        "O checkout tem três passos claros: dados pessoais, entrega com cálculo de frete pelo CEP e pagamento com Pix (com desconto) ou cartão em até 6x, com validação em cada campo.",
        "A loja foi desenhada para computador e celular, com sacola lateral, busca, menu por categoria e uma newsletter mensal para manter a cliente por perto.",
      ],
      media: {
        image: getProjectImage("ervario", "entrega"),
        mock: "checkout",
        tone: "sand",
        alt: "Checkout da Ervário com dados pessoais e resumo do pedido",
      },
    },
    results: [
      {
        value: "3",
        label: "passos do carrinho ao pedido",
      },
      {
        value: "5%",
        label: "de desconto no Pix",
      },
      {
        value: "17",
        label: "produtos em 4 linhas de cuidado",
      },
    ],
  },
  {
    slug: "osa",
    preview: getProjectImage("osa", "tira"),
    client: "Osa",
    sector: "Saúde & bem-estar",
    location: "Brasil",
    year: "2026",
    services: ["App mobile", "UX/UI Design", "Protótipo navegável"],
    title: "Diário de ciclo menstrual com uma conta por dia do ciclo",
    summary: "Um app carinhoso e calmo para acompanhar menstruação, fase fértil, sintomas e humor.",
    cover: {
      image: getProjectImage("osa", "capa"),
      mock: "agenda",
      tone: "violet",
      alt: "Telas do app Osa: calendário, Hoje e fase do ciclo",
    },
    challenge: [
      "A Osa foi pensada como um diário de ciclo de uma pessoa só, com voz carinhosa e calma, longe da cara de planilha médica.",
      "O ponto central era fazer a pessoa entender, num olhar, em que fase está e o que esperar dos próximos dias, e registrar o próprio dia em poucos toques.",
    ],
    research: [
      {
        title: "A pulseira de contas",
        text: "A ideia que guia o app é uma pulseira: cada conta é um dia do ciclo. Na tela Hoje, o anel de contas mostra onde a pessoa está, os dias férteis e quanto falta para a próxima fase.",
        media: {
          image: getProjectImage("osa", "r1"),
          mock: "agenda",
          tone: "mist",
          alt: "Tela Hoje com o anel de contas do ciclo",
        },
      },
      {
        title: "Registro e calendário",
        text: "Sintomas, humor e fluxo entram com toques em blocos grandes. O calendário mostra menstruação prevista, período fértil, ovulação e os dias que já têm registro.",
        media: {
          image: getProjectImage("osa", "r2"),
          mock: "agenda",
          tone: "sand",
          alt: "Telas de registro do dia e do calendário",
        },
      },
    ],
    delivery: {
      text: [
        "Entregamos o app navegável com boas-vindas e cadastro, tela Hoje, calendário, registro do dia e explicação de cada fase, nos rosas da marca com o amarelo do pólen da flor como destaque.",
        "A tela de fase explica, em linguagem simples, o que acontece no corpo naquele momento e deixa claro que a previsão de fase não deve ser usada como método contraceptivo.",
      ],
      media: {
        image: getProjectImage("osa", "entrega"),
        mock: "agenda",
        tone: "violet",
        alt: "Quatro telas do app Osa lado a lado",
      },
    },
  },
];

export const portfolioProjects: Project[] = [
  {
    slug: "trabalha-brasil",
    home: true,
    preview: getProjectImage("trabalha-brasil", "tira"),
    client: "Trabalha Brasil",
    sector: "Empregos e RH",
    location: "Brasil",
    year: "2024 — hoje",
    services: ["Product design", "UX/UI Design", "Design System", "IA no recrutamento"],
    title: "Um produto, duas jornadas: quem procura emprego e quem contrata",
    summary: "Redesenho das jornadas de candidatos e empresas em uma das maiores plataformas de emprego do país.",
    website: "https://www.trabalhabrasil.com.br",
    cover: {
      image: getProjectImage("trabalha-brasil", "capa"),
      mock: "site",
      tone: "night",
      alt: "Site e app do Trabalha Brasil no notebook e no celular",
    },
    challenge: [
      "Um marketplace de empregos tem dois lados que dependem um do outro. O desafio foi criar uma experiência simples para quem procura trabalho e ágil para quem contrata, sem que um lado prejudique o outro.",
      "Do lado do candidato, eram muitas vagas, poucos filtros relevantes e formulários longos, que pesam principalmente no celular. Do lado da empresa, centenas de currículos por vaga, analisados um a um.",
    ],
    research: [
      {
        title: "Pesquisa antes da tela",
        text: "Desk research, benchmark com outras plataformas, pesquisa quantitativa, matriz CSD, personas e mapa de empatia guiaram cada decisão de interface.",
        media: {
          image: getProjectImage("trabalha-brasil", "r1"),
          mock: "site",
          tone: "night",
          alt: "Navegador com o site trabalhabrasil.com.br",
        },
      },
      {
        title: "Quatro pilares do produto",
        text: "Buscar vagas, currículo, anunciar vagas e triagem com IA: currículo criado em minutos e sem custo, busca por função e cidade, descrição de vaga gerada em segundos e a IA apontando os perfis mais aderentes.",
        media: {
          image: getProjectImage("trabalha-brasil", "r2"),
          mock: "crm",
          tone: "sand",
          alt: "Os quatro pilares: buscar vagas, currículo, anunciar vagas e triagem com IA",
        },
      },
    ],
    delivery: {
      text: [
        "Desde janeiro de 2024 desenhamos as jornadas de candidatos e empresas, evoluímos o Design System e levamos inteligência artificial para dentro do processo de recrutamento.",
        "As metas do redesenho: aumentar a conversão do cadastro de currículo, reduzir o tempo até a empresa receber candidatos aderentes e aumentar a renovação dos planos.",
      ],
      media: {
        image: getProjectImage("trabalha-brasil", "entrega"),
        mock: "dashboard",
        tone: "night",
        alt: "Números do Trabalha Brasil",
      },
    },
    results: [
      {
        value: "+24 mi",
        label: "vagas cadastradas",
      },
      {
        value: "+10 mil",
        label: "empresas ativas",
      },
      {
        value: "+1.500",
        label: "telas e estados desenhados",
      },
    ],
  },
  {
    slug: "agrofly",
    home: true,
    preview: getProjectImage("agrofly", "tira"),
    client: "Agrofly",
    sector: "Agronegócio",
    location: "Brasil",
    year: "2026",
    services: ["Plataforma web", "UX/UI Design", "Dashboards"],
    title: "Gestão rural inteligente, com os dados da fazenda em um só lugar",
    summary: "Rebanho, finanças, estoque e métricas da propriedade em dashboards claros para o produtor decidir melhor.",
    cover: {
      image: getProjectImage("agrofly", "capa"),
      mock: "dashboard",
      tone: "night",
      alt: "Produtor rural e a marca Agrofly",
    },
    challenge: [
      "Processos manuais e controles espalhados tornam difícil acompanhar custos, estoque e resultados financeiros da propriedade.",
      "Sem informações centralizadas, o produtor perde a visão do rebanho, dos indicadores produtivos e das operações do dia a dia.",
    ],
    research: [
      {
        title: "Dashboard da fazenda",
        text: "A tela inicial reúne rebanho, ganho médio diário, resultado financeiro, alertas de estoque, clima e cotação do boi gordo, para a decisão começar pelo que importa.",
        media: {
          image: getProjectImage("agrofly", "r1"),
          mock: "dashboard",
          tone: "sand",
          alt: "Dashboard do Agrofly em um notebook",
        },
      },
      {
        title: "Manejo do rebanho",
        text: "Animais, lotes, áreas, movimentação, pesagem, sanidade, nutrição e mortalidade organizados em abas, com o histórico e a variação de peso de cada animal.",
        media: {
          image: getProjectImage("agrofly", "r2"),
          mock: "dashboard",
          tone: "mist",
          alt: "Tela de pesagens do rebanho",
        },
      },
    ],
    delivery: {
      text: [
        "Uma plataforma de gestão rural que conecta as informações da fazenda em um único ambiente, com dashboards e indicadores que ajudam o produtor a gerenciar melhor a operação.",
        "A experiência foi pensada para ser simples e organizada, com vídeos de apoio para o produtor dominar a plataforma no seu ritmo.",
      ],
      media: {
        image: getProjectImage("agrofly", "entrega"),
        mock: "dashboard",
        tone: "night",
        alt: "Tela de métricas do Agrofly",
      },
    },
  },
  {
    slug: "agricultor-digital",
    preview: getProjectImage("agricultor-digital", "tira"),
    client: "Agricultor Digital",
    sector: "Agro e alimentos",
    location: "Brasil",
    services: ["App mobile", "Branding", "UX/UI Design"],
    title: "Marketplace que conecta produtores rurais a quem compra",
    summary: "Um app para divulgar, negociar e vender produtos agrícolas, com feiras e mercados municipais na palma da mão.",
    cover: {
      image: getProjectImage("agricultor-digital", "entrega"),
      mock: "store",
      tone: "sand",
      alt: "Três telas do app Agricultor Digital",
    },
    challenge: [
      "O Agricultor Digital nasceu para tornar a comercialização de produtos agrícolas mais simples, acessível e direta.",
      "A plataforma conecta produtores rurais a compradores em um único ambiente digital, facilitando a divulgação, a negociação e a venda.",
    ],
    research: [
      {
        title: "Marca e iconografia",
        text: "A identidade parte de uma cesta de feira, com verdes de folha e lima, e ganhou um conjunto de ícones próprios para as categorias de produtos.",
        media: {
          image: getProjectImage("agricultor-digital", "r1"),
          mock: "store",
          tone: "sand",
          alt: "Ícone do app e conjunto de ícones de categorias",
        },
      },
      {
        title: "O app no dia a dia",
        text: "Busca, feiras e mercados municipais, produtos com preço e estoque, e o assistente Curió para ajudar quem está começando.",
        media: {
          image: getProjectImage("agricultor-digital", "r2"),
          mock: "store",
          tone: "mist",
          alt: "App Agricultor Digital no celular",
        },
      },
    ],
    delivery: {
      text: [
        "Telas de acesso, boas-vindas e a loja de cada vendedor, com produtos, preço por unidade, estoque e entrega grátis em destaque.",
        "Contas separadas para produtor e comprador, com entrada por e-mail, Google ou Apple.",
      ],
      media: {
        image: getProjectImage("agricultor-digital", "capa"),
        mock: "store",
        tone: "night",
        alt: "Marca e telas do app Agricultor Digital",
      },
    },
  },
  {
    slug: "redacao-brasil",
    preview: getProjectImage("redacao-brasil", "tira"),
    client: "Redação Brasil",
    sector: "Educação",
    location: "Brasil",
    services: ["Branding", "Web e mobile", "IA"],
    title: "Redações do Enem corrigidas por IA em menos de um minuto",
    summary: "O estudante envia a redação e recebe nota e feedback detalhado em cada competência.",
    cover: {
      image: getProjectImage("redacao-brasil", "capa"),
      mock: "landing",
      tone: "brand",
      alt: "Campanha da marca Redação Brasil",
    },
    challenge: [
      "Treinar a redação do Enem exige escrever muito e receber retorno rápido sobre cada texto.",
      "A Redação Brasil corrige redações de forma automática, com análise detalhada para o estudante entender onde perdeu pontos e como melhorar.",
    ],
    research: [
      {
        title: "Uma marca direta",
        text: "A marca foi construída sobre grid, com tipografia forte e o azul e o amarelo como cores principais, pensada para falar com estudantes.",
        media: {
          image: getProjectImage("redacao-brasil", "r1"),
          mock: "landing",
          tone: "sand",
          alt: "Construção do logotipo Redação Brasil sobre grid",
        },
      },
      {
        title: "Protótipos mobile",
        text: "Acesso, painel com redações corrigidas e nota média, escrita com tema e anexo, extração do texto da foto e histórico com a nota final.",
        media: {
          image: getProjectImage("redacao-brasil", "r2"),
          mock: "chat",
          tone: "night",
          alt: "Telas mobile da Redação Brasil",
        },
      },
    ],
    delivery: {
      text: [
        "O estudante envia a redação e recebe a análise de cada competência, com comentários sobre norma padrão, argumentação, repertório e proposta de intervenção.",
        "O escopo incluiu marca e identidade, fluxogramas, a interface do site e peças para redes sociais.",
      ],
      media: {
        image: getProjectImage("redacao-brasil", "entrega"),
        mock: "landing",
        tone: "brand",
        alt: "Peça: suas redações corrigidas por IA de forma rápida",
      },
    },
    results: [
      {
        value: "< 1 min",
        label: "para corrigir uma redação",
      },
      {
        value: "5",
        label: "competências do Enem analisadas",
      },
    ],
  },
  {
    slug: "redtrabaje",
    preview: getProjectImage("redtrabaje", "tira"),
    client: "RedTrabaje",
    sector: "Empregos",
    location: "América do Sul e Espanha",
    year: "2023",
    services: ["MVP", "UX Design", "UI Design"],
    title: "MVP de uma plataforma de vagas para a América do Sul e a Espanha",
    summary: "Site de vagas em português e espanhol, com currículo gratuito e candidatura em poucos minutos.",
    cover: {
      image: getProjectImage("redtrabaje", "capa"),
      mock: "site",
      tone: "ink",
      alt: "Marca RedTrabaje",
    },
    challenge: [
      "A tarefa era criar o MVP de uma plataforma de vagas para a América do Sul e a Espanha, conectando candidatos e empresas.",
      "O produto precisava funcionar em português e espanhol e levar o candidato do cadastro à candidatura com o mínimo de atrito.",
    ],
    research: [
      {
        title: "Descrição e papel",
        text: "O time ficou com o UX e o UI: estrutura das jornadas de candidato e empresa, telas e componentes, do primeiro rascunho ao protótipo.",
        media: {
          image: getProjectImage("redtrabaje", "r1"),
          mock: "site",
          tone: "sand",
          alt: "Descrição geral do projeto RedTrabaje",
        },
      },
      {
        title: "Home do candidato",
        text: "Busca por função logo no início, vagas home office, híbridas ou presenciais, e passos simples para criar o currículo e se candidatar.",
        media: {
          image: getProjectImage("redtrabaje", "r2"),
          mock: "site",
          tone: "mist",
          alt: "Home do candidato no RedTrabaje",
        },
      },
    ],
    delivery: {
      text: [
        "Cadastro e login, criação rápida do currículo, visualização do currículo, vaga com benefícios e indicação de vagas para PCD, além da home e do painel da empresa.",
        "Ao se candidatar, a pessoa recebe a confirmação na hora e o aviso de que o contato vem por WhatsApp e e-mail.",
      ],
      media: {
        image: getProjectImage("redtrabaje", "entrega"),
        mock: "site",
        tone: "ink",
        alt: "Ícone do RedTrabaje sobre fundo laranja",
      },
    },
  },
  {
    slug: "newupware",
    preview: getProjectImage("newupware", "tira"),
    client: "NewUpware",
    sector: "Energia solar e tecnologia",
    location: "Brasil",
    services: ["Site institucional", "Loja de produtos", "Social media"],
    title: "Site e comunicação para uma empresa de energia solar e tecnologia",
    summary: "Presença digital para uma empresa com mais de 30 anos em tecnologia, automação, segurança e energia solar.",
    cover: {
      image: getProjectImage("newupware", "capa"),
      mock: "site",
      tone: "mist",
      alt: "Site da NewUpware em um monitor diante de placas solares",
    },
    challenge: [
      "A New Upware está há mais de 30 anos no mercado com soluções em tecnologia, automação, segurança e energia solar, para residências e empresas.",
      "O site precisava traduzir essa experiência em confiança: mostrar as marcas parceiras e os dados de energia limpa, e levar o visitante a pedir um orçamento.",
    ],
    research: [
      {
        title: "Vitrine de produtos",
        text: "As melhores marcas do mercado, parcelamento sem juros, envio imediato e desconto no pagamento à vista, com o WhatsApp sempre à mão.",
        media: {
          image: getProjectImage("newupware", "r1"),
          mock: "store",
          tone: "mist",
          alt: "Página de produtos da NewUpware em um tablet",
        },
      },
      {
        title: "Processo",
        text: "Pesquisa e conceito, estilo visual, protótipo interativo, refinamento com testes e a interface final.",
        media: {
          image: getProjectImage("newupware", "r2"),
          mock: "flow",
          tone: "sand",
          alt: "Linha do tempo do projeto",
        },
      },
    ],
    delivery: {
      text: [
        "Além do site, criamos posts para as redes com a mesma linguagem: economia na conta de energia, sol virando economia e investimento em um futuro sustentável.",
        "Os dados de impacto, como energia limpa gerada e CO₂ evitado, ganharam destaque para reforçar a credibilidade da marca.",
      ],
      media: {
        image: getProjectImage("newupware", "entrega"),
        mock: "landing",
        tone: "night",
        alt: "Três posts da NewUpware para o Instagram",
      },
    },
  },
];

/** Ordem de exibição dos projetos. */
export const projectSlugOrder: string[] = [
  "snap-pix",
  "bagre-cam",
  "trabalha-brasil",
  "agrofly",
  "ervario",
  "redacao-brasil",
  "agricultor-digital",
  "redtrabaje",
  "newupware",
  "osa",
];

export const unorderedProjects: Project[] = [...recentProjects, ...portfolioProjects];

/** Todos os projetos, na ordem de `projectSlugOrder`. */
export const projects: Project[] = projectSlugOrder
  .map((slug) => unorderedProjects.find((project) => project.slug === slug))
  .filter((project): project is Project => project !== undefined);

/** Até quatro projetos marcados com `home`, para os destaques da home. */
export const homeProjects: Project[] = projects.filter((project) => project.home).slice(0, 4);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
