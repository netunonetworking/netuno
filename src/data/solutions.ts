import { ervarioCheckout, ervarioStorefront } from "@/data/project-images";
import type { MockupKind } from "@/data/projects";

/** Título em duas linhas (a segunda costuma receber destaque). */
export type TitleLines = [string, string];

/** Bloco "por que" da página da solução. */
export type SolutionWhy = {
  overline: string;
  title: TitleLines;
  paragraphs: string[];
};

/** Diferencial numerado da solução. */
export type SolutionDifferential = {
  title: string;
  desc: string;
};

/** Item de "O que entregamos". */
export type SolutionDeliverable = {
  title: string;
  desc: string;
  /** Nome de ícone aceito por `NamedIcon`. */
  icon: string;
};

/** Etapa de "Como construímos". */
export type SolutionStep = {
  title: string;
  desc: string;
  /** Selo opcional da etapa (ex.: "Mensal"). */
  tag?: string;
};

export type SolutionFaqItem = {
  q: string;
  a: string;
};

/** Público atendido (seção extra `audience`). */
export type SolutionAudienceItem = {
  title: string;
  desc: string;
  /** Nome de ícone aceito por `NamedIcon`. */
  icon: string;
};

/** Modelo de contratação (seção extra `models`). */
export type SolutionModel = {
  name: string;
  desc: string;
  bullets: string[];
  /** Card em destaque ("Mais escolhido"). */
  featured?: boolean;
};

/** Aba da vitrine (seção extra `tabs`): imagem quando existe, senão o mockup `mock`. */
export type SolutionTab = {
  label: string;
  title: string;
  desc: string;
  bullets: string[];
  mock: MockupKind;
  image?: string;
  alt?: string;
  /** Valor de `object-position` da imagem. */
  pos?: string;
};

/** Seção extra da página da solução, discriminada por `kind`. */
export type SolutionExtra =
  | {
      kind: "audience";
      overline: string;
      title: TitleLines;
      items: SolutionAudienceItem[];
    }
  | {
      kind: "models";
      overline: string;
      title: TitleLines;
      items: SolutionModel[];
    }
  | {
      kind: "tabs";
      overline: string;
      title: TitleLines;
      tabs: SolutionTab[];
    };

/** Solução oferecida pela Netuno, com todo o conteúdo da sua página. */
export type Solution = {
  slug: string;
  name: string;
  overline: string;
  title: TitleLines;
  subtitle: string;
  /** Título e descrição do card na página de soluções. */
  hubTitle: string;
  hubDesc: string;
  seoTitle: string;
  mock: MockupKind;
  why: SolutionWhy;
  diffs: SolutionDifferential[];
  deliverTitle: TitleLines;
  deliver: SolutionDeliverable[];
  stepsTitle: TitleLines;
  steps: SolutionStep[];
  extra: SolutionExtra;
  faq: SolutionFaqItem[];
};

/** Versão resumida de uma solução (menus, rodapé, formulário de contato). */
export type SolutionSummary = {
  slug: string;
  name: string;
  short: string;
  /** Nome de ícone aceito por `NamedIcon`. */
  icon: string;
};

export const solutions: Solution[] = [
  {
    slug: "landing-pages",
    name: "Landing pages",
    overline: "Landing pages",
    title: ["Uma página feita para", "transformar visita em cliente"],
    subtitle: "Landing pages rápidas, bonitas e escritas para converter, com WhatsApp, agenda e métricas integrados desde o primeiro dia.",
    hubTitle: "Mais contatos com uma página só",
    hubDesc: "Para campanhas, lançamentos e profissionais que querem a agenda cheia.",
    seoTitle: "Landing pages que geram contatos e vendas | Netuno",
    mock: "landing",
    why: {
      overline: "Por que começar por aqui",
      title: ["Quem chega pelo anúncio", "precisa de um motivo para ficar"],
      paragraphs: [
        "Muitos negócios investem em anúncio e mandam o visitante para um perfil do Instagram ou para um site genérico. A pessoa chega com interesse e sai sem saber qual é o próximo passo.",
        "Uma landing page bem feita resolve isso: uma oferta clara, provas de confiança e um botão que leva direto para a conversa no WhatsApp ou para o agendamento.",
      ],
    },
    diffs: [
      {
        title: "Texto que vende",
        desc: "Escrevemos a página com você, a partir das dúvidas reais dos seus clientes.",
      },
      {
        title: "Design exclusivo",
        desc: "Nada de modelo pronto: a página tem a cara do seu negócio.",
      },
      {
        title: "Rápida no celular",
        desc: "Feita para abrir em segundos, no aparelho em que o seu cliente está.",
      },
      {
        title: "Pronta para medir",
        desc: "Pixel, Google Analytics e eventos configurados para saber o que funciona.",
      },
    ],
    deliverTitle: ["Tudo o que uma página precisa", "para gerar resultado"],
    deliver: [
      {
        title: "WhatsApp e formulários",
        desc: "Cada botão leva a uma conversa, com a mensagem já escrita.",
        icon: "message",
      },
      {
        title: "Agendamento online",
        desc: "Integração com a sua agenda para o cliente marcar sozinho.",
        icon: "calendar",
      },
      {
        title: "Texto de conversão",
        desc: "Oferta, benefícios e respostas às objeções, na ordem certa.",
        icon: "pen",
      },
      {
        title: "Design responsivo",
        desc: "Pensado primeiro para o celular, perfeito também no computador.",
        icon: "smartphone",
      },
      {
        title: "SEO técnico",
        desc: "Estrutura, títulos e velocidade prontos para o Google.",
        icon: "search",
      },
      {
        title: "Métricas e pixel",
        desc: "GA4, Meta Pixel e eventos de conversão configurados.",
        icon: "chart",
      },
      {
        title: "Domínio e hospedagem",
        desc: "Publicamos e configuramos tudo no nome da sua empresa.",
        icon: "globe",
      },
      {
        title: "Testes A/B",
        desc: "Variações de título e oferta para descobrir o que converte mais.",
        icon: "split",
      },
    ],
    stepsTitle: ["Como construímos", "a sua landing page"],
    steps: [
      {
        title: "Briefing",
        desc: "Entendemos a oferta, o público e o objetivo da página em uma conversa curta.",
      },
      {
        title: "Texto e estrutura",
        desc: "Wireframe e textos aprovados com você antes de qualquer design.",
      },
      {
        title: "Design",
        desc: "Interface exclusiva no Figma, com a identidade do seu negócio.",
      },
      {
        title: "Desenvolvimento",
        desc: "Página construída, rápida, responsiva e testada em vários aparelhos.",
      },
      {
        title: "Publicação e métricas",
        desc: "No ar, com métricas configuradas e ajustes a partir dos dados.",
        tag: "Recorrente",
      },
    ],
    extra: {
      kind: "audience",
      overline: "Para quem é",
      title: ["Feita para quem vive", "de agenda e indicação"],
      items: [
        {
          title: "Clínicas e consultórios",
          desc: "Agendamento direto da página e menos faltas.",
          icon: "stethoscope",
        },
        {
          title: "Psicólogos e terapeutas",
          desc: "Apresentação acolhedora e primeiro contato fácil.",
          icon: "heart",
        },
        {
          title: "Nutricionistas e personal",
          desc: "Planos, resultados e agenda em um só lugar.",
          icon: "dumbbell",
        },
        {
          title: "Salões e estúdios",
          desc: "Serviços, preços e horários sem troca de mensagens.",
          icon: "scissors",
        },
        {
          title: "Contabilidade e advocacia",
          desc: "Autoridade e confiança para fechar novos clientes.",
          icon: "scale",
        },
        {
          title: "Lançamentos e eventos",
          desc: "Página de campanha no ar em tempo recorde.",
          icon: "megaphone",
        },
      ],
    },
    faq: [
      {
        q: "Quanto tempo leva para a página ficar pronta?",
        a: "Depende do conteúdo e do ritmo de aprovações. No diagnóstico definimos o prazo junto com você, e ele fica registrado na proposta.",
      },
      {
        q: "Preciso ter textos e fotos prontos?",
        a: "Não. Escrevemos os textos com você e indicamos imagens de banco de alta qualidade, ou orientamos uma sessão de fotos quando faz sentido.",
      },
      {
        q: "Domínio e hospedagem estão inclusos?",
        a: "Configuramos domínio e hospedagem para você, sempre no nome da sua empresa. Os custos de cada serviço ficam detalhados na proposta.",
      },
      {
        q: "Consigo alterar a página depois?",
        a: "Sim. Podemos entregar com um painel simples para textos e imagens, ou cuidar das alterações para você em um plano mensal.",
      },
    ],
  },
  {
    slug: "sites",
    name: "Sites institucionais",
    overline: "Sites institucionais",
    title: ["Um site à altura", "do que a sua empresa entrega"],
    subtitle: "Sites com design exclusivo, otimizados para o Google e fáceis de atualizar, para o cliente confiar em você antes mesmo da primeira conversa.",
    hubTitle: "Credibilidade desde o primeiro clique",
    hubDesc: "Para empresas que querem ser encontradas no Google e passar confiança.",
    seoTitle: "Sites institucionais com design exclusivo | Netuno",
    mock: "site",
    why: {
      overline: "Por que investir no seu site",
      title: ["O cliente pesquisa você", "antes de entrar em contato"],
      paragraphs: [
        "Antes de ligar, o cliente procura o seu nome no Google, abre o site e decide em poucos segundos se você parece confiável. Um site desatualizado ou lento perde esse cliente sem você saber.",
        "Construímos sites que explicam o que você faz com clareza, mostram provas do seu trabalho e facilitam o contato, e que continuam fáceis de atualizar depois do lançamento.",
      ],
    },
    diffs: [
      {
        title: "Estrutura para o Google",
        desc: "Arquitetura de páginas e conteúdo pensada para buscas reais.",
      },
      {
        title: "Design que passa confiança",
        desc: "Identidade visual aplicada com cuidado em cada página.",
      },
      {
        title: "Fácil de atualizar",
        desc: "Painel para editar textos, imagens e notícias sem depender de ninguém.",
      },
      {
        title: "Rápido e seguro",
        desc: "Boa nota nos testes de velocidade, SSL e backups configurados.",
      },
    ],
    deliverTitle: ["O que entra", "no seu site"],
    deliver: [
      {
        title: "Páginas institucionais",
        desc: "Home, sobre, serviços, equipe e contato, com conteúdo claro.",
        icon: "file",
      },
      {
        title: "Blog e conteúdo",
        desc: "Artigos que respondem dúvidas e trazem visitas do Google.",
        icon: "pen",
      },
      {
        title: "SEO on-page",
        desc: "Títulos, descrições, dados estruturados e sitemap.",
        icon: "search",
      },
      {
        title: "Painel de edição",
        desc: "Você atualiza o conteúdo sem mexer em código.",
        icon: "edit",
      },
      {
        title: "Versão em outros idiomas",
        desc: "Quando o seu público também está fora do Brasil.",
        icon: "languages",
      },
      {
        title: "Integrações",
        desc: "WhatsApp, CRM, agenda e formulários conectados.",
        icon: "plug",
      },
      {
        title: "Google Meu Negócio",
        desc: "Perfil revisado para aparecer nas buscas da região.",
        icon: "map",
      },
      {
        title: "Acessibilidade",
        desc: "Contraste, navegação por teclado e textos alternativos.",
        icon: "accessibility",
      },
    ],
    stepsTitle: ["Como construímos", "o seu site"],
    steps: [
      {
        title: "Diagnóstico",
        desc: "Entendemos posicionamento, concorrência e o que o site precisa resolver.",
      },
      {
        title: "Arquitetura e conteúdo",
        desc: "Mapa do site e textos de cada página, aprovados com você.",
      },
      {
        title: "Design",
        desc: "Layout das páginas principais no Figma, com a sua identidade.",
      },
      {
        title: "Desenvolvimento",
        desc: "Site construído, com painel de edição e testes em vários aparelhos.",
      },
      {
        title: "Lançamento e evolução",
        desc: "Publicação, migração de domínio e melhorias contínuas.",
        tag: "Mensal",
      },
    ],
    extra: {
      kind: "models",
      overline: "Modelos de contratação",
      title: ["Escolha como", "quer trabalhar com a gente"],
      items: [
        {
          name: "Projeto fechado",
          desc: "Escopo, prazo e valor definidos no começo. Ideal para quem quer o site pronto e independente.",
          bullets: ["Escopo e prazo definidos", "Treinamento do painel", "Garantia de correções após o lançamento"],
        },
        {
          name: "Projeto + manutenção",
          desc: "O projeto completo e um plano mensal para atualizações, segurança e pequenas melhorias.",
          bullets: ["Tudo do projeto fechado", "Atualizações e backups", "Alterações de conteúdo inclusas"],
          featured: true,
        },
        {
          name: "Evolução contínua",
          desc: "Um time dedicado a melhorar o site todo mês, com metas de tráfego e conversão.",
          bullets: ["Novas páginas e testes", "Conteúdo para SEO", "Relatório mensal de resultados"],
        },
      ],
    },
    faq: [
      {
        q: "Vocês fazem a migração do meu site atual?",
        a: "Sim. Levamos o conteúdo que vale a pena, redirecionamos as páginas antigas para não perder posição no Google e cuidamos da troca do domínio.",
      },
      {
        q: "Vou conseguir atualizar o site sozinho?",
        a: "Sim. Entregamos com um painel de edição e um treinamento rápido. Se preferir, cuidamos das alterações no plano de manutenção.",
      },
      {
        q: "O site aparece no Google?",
        a: "Entregamos a base técnica de SEO pronta. A posição depende também de conteúdo e tempo, e podemos acompanhar isso com você na evolução contínua.",
      },
      {
        q: "O site fica no meu nome?",
        a: "Sim. Domínio, hospedagem, código e design são da sua empresa.",
      },
    ],
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    overline: "E-commerce",
    title: ["Uma loja virtual", "pronta para vender todos os dias"],
    subtitle: "Do catálogo ao pagamento: lojas rápidas, integradas a Pix, cartão, frete e estoque, para vender também quando a loja física está fechada.",
    hubTitle: "A sua loja aberta 24 horas",
    hubDesc: "Para comércios que querem vender pela internet sem complicação.",
    seoTitle: "E-commerce sob medida com Pix, frete e estoque | Netuno",
    mock: "store",
    why: {
      overline: "Por que uma loja própria",
      title: ["Vender online não é", "só colocar produtos no ar"],
      paragraphs: [
        "Vender por mensagem e por marketplace funciona até certo ponto: as taxas sobem, o cliente não é seu e cada venda exige uma conversa. Uma loja própria vende sozinha e guarda o relacionamento com quem compra.",
        "Montamos a loja pensando no caminho inteiro: encontrar o produto, confiar, pagar sem atrito e receber no prazo, com uma gestão simples para você do outro lado.",
      ],
    },
    diffs: [
      {
        title: "Checkout sem atrito",
        desc: "Menos etapas entre o carrinho e o pagamento aprovado.",
      },
      {
        title: "Pagamento e frete integrados",
        desc: "Pix, cartão, boleto e cálculo de frete automático.",
      },
      {
        title: "Gestão simples",
        desc: "Pedidos, estoque e clientes em um painel fácil de usar.",
      },
      {
        title: "Pronta para crescer",
        desc: "Promoções, cupons e integrações quando você precisar.",
      },
    ],
    deliverTitle: ["Tudo para vender", "e para gerenciar as vendas"],
    deliver: [
      {
        title: "Catálogo e variações",
        desc: "Tamanhos, cores e kits organizados por categoria.",
        icon: "tag",
      },
      {
        title: "Pix, cartão e boleto",
        desc: "Pagamentos integrados com confirmação automática.",
        icon: "wallet",
      },
      {
        title: "Cálculo de frete",
        desc: "Correios, transportadoras ou entrega local.",
        icon: "truck",
      },
      {
        title: "Pedidos e estoque",
        desc: "Baixa automática e alerta de produto acabando.",
        icon: "package",
      },
      {
        title: "Cupons e promoções",
        desc: "Descontos, frete grátis e campanhas sazonais.",
        icon: "percent",
      },
      {
        title: "Carrinho abandonado",
        desc: "Lembretes automáticos para recuperar vendas.",
        icon: "cart",
      },
      {
        title: "Integrações",
        desc: "Marketplaces, ERP e emissão de nota fiscal.",
        icon: "plug",
      },
      {
        title: "Relatórios de vendas",
        desc: "Faturamento, ticket médio e produtos campeões.",
        icon: "chart",
      },
    ],
    stepsTitle: ["Como montamos", "a sua loja"],
    steps: [
      {
        title: "Diagnóstico",
        desc: "Catálogo, logística, meios de pagamento e metas de venda.",
      },
      {
        title: "Experiência de compra",
        desc: "Jornada do cliente e páginas principais desenhadas no Figma.",
      },
      {
        title: "Construção",
        desc: "Loja, painel e integrações desenvolvidos e testados.",
      },
      {
        title: "Cadastro e lançamento",
        desc: "Produtos no ar, pagamentos homologados e primeira venda.",
      },
      {
        title: "Crescimento",
        desc: "Campanhas, melhorias de conversão e novas integrações.",
        tag: "Mensal",
      },
    ],
    extra: {
      kind: "tabs",
      overline: "Por dentro da loja",
      title: ["Da vitrine ao pedido entregue,", "tudo conectado"],
      tabs: [
        {
          label: "Vitrine",
          title: "Uma vitrine que vende sozinha",
          desc: "Produtos organizados, fotos grandes e filtros que ajudam o cliente a encontrar o que procura.",
          bullets: ["Busca e filtros", "Variações de produto", "Selos de confiança"],
          mock: "store",
          image: ervarioStorefront,
          alt: "Catálogo da loja Ervário com filtros por tipo de pele",
          pos: "left top",
        },
        {
          label: "Checkout",
          title: "Pagamento em poucos toques",
          desc: "Checkout curto, com Pix na hora, cartão em parcelas e frete calculado pelo CEP.",
          bullets: ["Pix com QR Code", "Cartão parcelado", "Frete pelo CEP"],
          mock: "checkout",
          image: ervarioCheckout,
          alt: "Checkout da loja Ervário com dados pessoais e resumo do pedido",
          pos: "center top",
        },
        {
          label: "Painel de pedidos",
          title: "Gestão sem planilha",
          desc: "Pedidos, estoque e faturamento em tempo real, com avisos automáticos para o cliente.",
          bullets: ["Status do pedido", "Baixa de estoque", "Relatórios de venda"],
          mock: "orders",
        },
      ],
    },
    faq: [
      {
        q: "Qual plataforma vocês usam?",
        a: "Escolhemos no diagnóstico: pode ser uma plataforma pronta, quando ela atende bem, ou uma loja desenvolvida sob medida, quando o seu processo pede.",
      },
      {
        q: "Vocês integram com o meu sistema de estoque?",
        a: "Na maioria dos casos, sim. Avaliamos o seu sistema atual e propomos a melhor forma de manter estoque e pedidos sincronizados.",
      },
      {
        q: "Quem cadastra os produtos?",
        a: "Podemos fazer o cadastro inicial e treinar a sua equipe para os próximos.",
      },
      {
        q: "E as taxas de pagamento?",
        a: "Você escolhe o intermediador e as taxas ficam no seu contrato com ele. Ajudamos a comparar as opções.",
      },
    ],
  },
  {
    slug: "sistemas",
    name: "Sistemas sob medida",
    overline: "Sistemas sob medida",
    title: ["Software do jeito", "que a sua operação funciona"],
    subtitle: "Agendamentos, ordens de serviço, financeiro, CRM e portais: sistemas web feitos para o seu processo, e não o contrário.",
    hubTitle: "Menos planilha, mais controle",
    hubDesc: "Para operações que cresceram mais rápido que as ferramentas.",
    seoTitle: "Sistemas sob medida para a sua operação | Netuno",
    mock: "dashboard",
    why: {
      overline: "Por que sob medida",
      title: ["Planilha e sistema genérico", "têm limite"],
      paragraphs: [
        "No começo, planilha e aplicativo pronto resolvem. Com o crescimento, aparecem retrabalho, informação espalhada e decisões tomadas no escuro, e a equipe passa a se adaptar à ferramenta.",
        "Um sistema sob medida faz o caminho inverso: modelamos o seu processo, automatizamos o que é repetitivo e colocamos os números certos na frente de quem decide.",
      ],
    },
    diffs: [
      {
        title: "Feito para o seu processo",
        desc: "Telas e regras desenhadas a partir de como a sua equipe trabalha.",
      },
      {
        title: "Integra com o que você usa",
        desc: "WhatsApp, e-mail, ERP, pagamentos e planilhas existentes.",
      },
      {
        title: "Acesso de qualquer lugar",
        desc: "Sistema web que funciona no computador e no celular.",
      },
      {
        title: "Seguro e escalável",
        desc: "Controle de acesso, backups e arquitetura pronta para crescer.",
      },
    ],
    deliverTitle: ["O que podemos construir", "para a sua operação"],
    deliver: [
      {
        title: "Agendamento online",
        desc: "Agenda por profissional, lembretes e confirmação automática.",
        icon: "calendar",
      },
      {
        title: "Ordens de serviço",
        desc: "Do orçamento à entrega, com status visível para o cliente.",
        icon: "wrench",
      },
      {
        title: "Financeiro e cobranças",
        desc: "Contas, recebimentos, Pix e conciliação em um lugar só.",
        icon: "wallet",
      },
      {
        title: "CRM e funil de vendas",
        desc: "Leads, propostas e follow-ups sem cair no esquecimento.",
        icon: "filter",
      },
      {
        title: "Portal do cliente",
        desc: "Área logada para documentos, pedidos e solicitações.",
        icon: "users",
      },
      {
        title: "Relatórios e dashboards",
        desc: "Indicadores atualizados sozinhos, prontos para decidir.",
        icon: "chart",
      },
      {
        title: "Integrações e APIs",
        desc: "Conexão com bancos, ERPs, marketplaces e outros sistemas.",
        icon: "plug",
      },
      {
        title: "App para a equipe",
        desc: "Versão mobile para quem trabalha na rua ou no balcão.",
        icon: "smartphone",
      },
    ],
    stepsTitle: ["Como construímos", "o seu sistema"],
    steps: [
      {
        title: "Imersão no processo",
        desc: "Acompanhamos a rotina da equipe e mapeamos gargalos e regras.",
      },
      {
        title: "Protótipo navegável",
        desc: "Você testa as telas no Figma antes de qualquer linha de código.",
      },
      {
        title: "Construção em ciclos",
        desc: "Entregas curtas e frequentes, com você validando cada parte.",
      },
      {
        title: "Implantação e treinamento",
        desc: "Migração de dados, treinamento da equipe e acompanhamento.",
      },
      {
        title: "Suporte e evolução",
        desc: "Correções, melhorias e novos módulos conforme o negócio cresce.",
        tag: "Mensal",
      },
    ],
    extra: {
      kind: "tabs",
      overline: "Exemplos de sistemas",
      title: ["Um sistema para cada", "gargalo da sua operação"],
      tabs: [
        {
          label: "Agenda",
          title: "Agenda que se confirma sozinha",
          desc: "Agenda por profissional e sala, com lembrete no WhatsApp e reagendamento pelo próprio cliente.",
          bullets: ["Lembretes automáticos", "Menos faltas", "Visão por profissional"],
          mock: "agenda",
        },
        {
          label: "Ordens de serviço",
          title: "Cada serviço com dono e status",
          desc: "Do orçamento à entrega, a equipe sabe o que fazer e o cliente acompanha sem precisar ligar.",
          bullets: ["Orçamento aprovado online", "Status em tempo real", "Histórico por cliente"],
          mock: "kanban",
        },
        {
          label: "Financeiro",
          title: "O caixa da empresa em uma tela",
          desc: "Entradas, saídas, inadimplência e previsão de caixa atualizadas sem digitar nada duas vezes.",
          bullets: ["Conciliação automática", "Cobrança por Pix", "Previsão de caixa"],
          mock: "dashboard",
        },
        {
          label: "CRM",
          title: "Nenhum lead esquecido",
          desc: "Funil visual com propostas, próximos passos e lembretes para a equipe comercial.",
          bullets: ["Funil por etapa", "Propostas e follow-up", "Origem de cada lead"],
          mock: "crm",
        },
      ],
    },
    faq: [
      {
        q: "Quanto custa um sistema sob medida?",
        a: "Depende do tamanho do processo. Começamos com um diagnóstico e uma primeira versão enxuta, que já resolve o principal, e evoluímos a partir dela.",
      },
      {
        q: "O código fica com a minha empresa?",
        a: "Sim. O sistema é seu, com código e dados documentados.",
      },
      {
        q: "Vocês migram os dados das planilhas?",
        a: "Sim. A migração faz parte da implantação, para a equipe começar a usar o sistema com o histórico completo.",
      },
      {
        q: "E se eu precisar de mudanças depois?",
        a: "O plano de suporte e evolução cobre correções e melhorias, e novos módulos são orçados à parte.",
      },
    ],
  },
  {
    slug: "ia",
    name: "IA & automações",
    overline: "IA & automações",
    title: ["IA que trabalha", "enquanto você atende"],
    subtitle: "Atendimento no WhatsApp, agendamentos e tarefas repetitivas resolvidos por agentes de IA treinados com as informações do seu negócio.",
    hubTitle: "Atendimento e rotina no piloto automático",
    hubDesc: "Para quem perde vendas por demorar a responder.",
    seoTitle: "IA e automações para atendimento e processos | Netuno",
    mock: "chat",
    why: {
      overline: "Por que agora",
      title: ["Responder rápido vende.", "A IA responde na hora."],
      paragraphs: [
        "Boa parte dos clientes desiste quando a resposta demora. À noite, no fim de semana ou no meio de um atendimento, a mensagem fica sem resposta e a venda vai para o concorrente.",
        "Criamos assistentes que conhecem os seus serviços, preços e horários, respondem na hora, agendam e passam a conversa para uma pessoa quando precisa. E automatizamos as tarefas que hoje tomam horas da equipe.",
      ],
    },
    diffs: [
      {
        title: "Treinada com o seu negócio",
        desc: "Responde com as suas informações, no seu tom de voz.",
      },
      {
        title: "Integra com o que você usa",
        desc: "WhatsApp, Instagram, agenda, CRM e sistemas internos.",
      },
      {
        title: "Passa para um humano",
        desc: "Sabe a hora de chamar a equipe, com o resumo da conversa.",
      },
      {
        title: "Mede cada conversa",
        desc: "Relatórios de atendimentos, agendamentos e vendas geradas.",
      },
    ],
    deliverTitle: ["Onde a IA", "já pode trabalhar por você"],
    deliver: [
      {
        title: "Atendimento no WhatsApp",
        desc: "Respostas na hora, 24 horas por dia.",
        icon: "message",
      },
      {
        title: "Assistente no site",
        desc: "Tira dúvidas e leva o visitante até o contato.",
        icon: "bot",
      },
      {
        title: "Agendamento automático",
        desc: "Consulta horários livres e marca sem intervenção.",
        icon: "calendar",
      },
      {
        title: "Qualificação de leads",
        desc: "Faz as perguntas certas antes de passar para a equipe.",
        icon: "filter",
      },
      {
        title: "Automação de processos",
        desc: "Planilhas, cadastros e avisos que se atualizam sozinhos.",
        icon: "zap",
      },
      {
        title: "E-mails e documentos",
        desc: "Rascunhos, resumos e propostas gerados em segundos.",
        icon: "mail",
      },
      {
        title: "Relatórios automáticos",
        desc: "Indicadores enviados no seu WhatsApp toda semana.",
        icon: "chart",
      },
      {
        title: "Integração com sistemas",
        desc: "A IA consulta e atualiza os seus dados com segurança.",
        icon: "plug",
      },
    ],
    stepsTitle: ["Como colocamos", "a IA para trabalhar"],
    steps: [
      {
        title: "Mapeamento",
        desc: "Listamos as perguntas e tarefas que mais tomam tempo da equipe.",
      },
      {
        title: "Base de conhecimento",
        desc: "Organizamos serviços, preços, regras e tom de voz do negócio.",
      },
      {
        title: "Construção e integrações",
        desc: "Assistente e automações conectados aos seus canais e sistemas.",
      },
      {
        title: "Testes com a equipe",
        desc: "Conversas reais em ambiente de teste antes de ir para o cliente.",
      },
      {
        title: "Acompanhamento",
        desc: "Revisão das conversas e melhorias contínuas nas respostas.",
        tag: "Mensal",
      },
    ],
    extra: {
      kind: "tabs",
      overline: "A IA em ação",
      title: ["Do primeiro “oi”", "ao horário marcado"],
      tabs: [
        {
          label: "Atendimento",
          title: "Resposta na hora, a qualquer hora",
          desc: "O assistente tira dúvidas, envia valores e oferece horários livres direto no WhatsApp.",
          bullets: ["24 horas por dia", "Tom de voz da marca", "Passa para a equipe"],
          mock: "chat",
        },
        {
          label: "Automação",
          title: "Tarefas que acontecem sozinhas",
          desc: "Um novo contato vira cadastro, lembrete, cobrança e relatório sem ninguém copiar e colar.",
          bullets: ["Gatilhos e regras", "Integração entre sistemas", "Alertas no WhatsApp"],
          mock: "flow",
        },
        {
          label: "Relatórios",
          title: "Números que chegam até você",
          desc: "Atendimentos, agendamentos e vendas consolidados e enviados toda semana.",
          bullets: ["Resumo semanal", "Conversões por canal", "Alertas de queda"],
          mock: "dashboard",
        },
      ],
    },
    faq: [
      {
        q: "A IA pode errar com o meu cliente?",
        a: "Limitamos o assistente às informações do seu negócio, testamos com a equipe antes de publicar e configuramos a passagem para um humano sempre que a pergunta foge do roteiro.",
      },
      {
        q: "Funciona no meu número de WhatsApp atual?",
        a: "Na maioria dos casos, sim, usando a API oficial do WhatsApp. Avaliamos o seu número no diagnóstico.",
      },
      {
        q: "Os dados dos meus clientes ficam seguros?",
        a: "Sim. Seguimos a LGPD, usamos provedores com políticas claras de privacidade e só damos acesso ao que o assistente precisa.",
      },
      {
        q: "Preciso ter um sistema para usar IA?",
        a: "Não. Começamos pelo atendimento e, se fizer sentido, conectamos a IA aos seus sistemas depois.",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((solution) => solution.slug === slug);
}

export const solutionSummaries: SolutionSummary[] = [
  {
    slug: "landing-pages",
    name: "Landing pages",
    short: "Uma página focada em gerar contatos e vendas",
    icon: "layout",
  },
  {
    slug: "sites",
    name: "Sites institucionais",
    short: "Presença profissional que passa confiança",
    icon: "globe",
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    short: "Loja virtual pronta para vender 24 horas",
    icon: "cart",
  },
  {
    slug: "sistemas",
    name: "Sistemas sob medida",
    short: "Software do jeito que a sua operação funciona",
    icon: "boxes",
  },
  {
    slug: "ia",
    name: "IA & automações",
    short: "Atendimento e rotinas no piloto automático",
    icon: "sparkles",
  },
];
