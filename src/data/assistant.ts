/** Link de atalho sugerido junto com a resposta do assistente. */
export type AssistantLink = {
  label: string;
  to: string;
};

/** Resposta do assistente: texto e links sugeridos. */
export type AssistantAnswer = {
  text: string;
  links: AssistantLink[];
};

/** Resposta acionada quando a pergunta contém alguma das palavras-chave (sem acento, minúsculas). */
export type AssistantAnswerEntry = {
  keys: string[];
  answer: AssistantAnswer;
};

export const ASSISTANT_NAME = "Astronauta";

/** Remove acentos e passa para minúsculas, para comparar textos digitados com as palavras-chave. */
export const normalizeSearchText = (text: string): string =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const talkToSpecialistLink: AssistantLink = {
  label: "Falar com especialista",
  to: "/contato",
};

export const assistantAnswers: AssistantAnswerEntry[] = [
  {
    keys: ["landing", "pagina de vendas", "pagina unica", "captura", "campanha", "anuncio"],
    answer: {
      text: "Sim! Criamos landing pages com texto pensado para converter, design exclusivo e integração com WhatsApp, agenda e métricas (Pixel e GA4). É o caminho mais rápido para transformar anúncio e Instagram em contatos.",
      links: [
        {
          label: "Landing pages",
          to: "/solucoes/landing-pages",
        },
        talkToSpecialistLink,
      ],
    },
  },
  {
    keys: ["site", "institucional", "website", "pagina da empresa", "google", "seo"],
    answer: {
      text: "Fazemos sites institucionais com design exclusivo, estrutura pronta para o Google e um painel para você atualizar o conteúdo sem depender de ninguém. Também cuidamos da migração do site antigo.",
      links: [
        {
          label: "Sites institucionais",
          to: "/solucoes/sites",
        },
        talkToSpecialistLink,
      ],
    },
  },
  {
    keys: [
      "e-commerce",
      "ecommerce",
      "loja",
      "vender online",
      "vender pela internet",
      "pix",
      "frete",
      "estoque",
      "produtos",
    ],
    answer: {
      text: "Fazemos, sim. Montamos lojas virtuais com Pix, cartão, frete pelo CEP, gestão de pedidos e estoque. Pode ser uma plataforma pronta ou uma loja sob medida, dependendo do seu processo.",
      links: [
        {
          label: "E-commerce",
          to: "/solucoes/e-commerce",
        },
        talkToSpecialistLink,
      ],
    },
  },
  {
    keys: [
      "sistema",
      "software",
      "agendamento",
      "agenda",
      "crm",
      "erp",
      "ordem de servico",
      "financeiro",
      "planilha",
      "portal",
      "app",
      "aplicativo",
    ],
    answer: {
      text: "Desenvolvemos sistemas sob medida: agendamento, ordens de serviço, financeiro, CRM, portais do cliente e apps para a equipe. Começamos com uma imersão no seu processo e um protótipo navegável antes do código.",
      links: [
        {
          label: "Sistemas sob medida",
          to: "/solucoes/sistemas",
        },
        talkToSpecialistLink,
      ],
    },
  },
  {
    keys: [
      "ia",
      "inteligencia artificial",
      "automacao",
      "automatizar",
      "chatbot",
      "bot",
      "whatsapp",
      "atendimento",
      "gpt",
      "agente",
    ],
    answer: {
      text: "Criamos assistentes de IA que atendem no WhatsApp e no site, agendam horários e passam a conversa para a equipe quando precisa. Também automatizamos tarefas repetitivas, como cadastros, avisos e relatórios.",
      links: [
        {
          label: "IA & automações",
          to: "/solucoes/ia",
        },
        talkToSpecialistLink,
      ],
    },
  },
  {
    keys: ["preco", "quanto custa", "valor", "orcamento", "investimento", "caro", "barato"],
    answer: {
      text: "Cada projeto é sob medida, então o valor depende do escopo. O primeiro passo é um diagnóstico gratuito: entendemos o seu momento e enviamos uma proposta com escopo, prazo e investimento.",
      links: [talkToSpecialistLink],
    },
  },
  {
    keys: ["prazo", "quanto tempo", "demora", "rapido", "quando fica pronto"],
    answer: {
      text: "O prazo depende do tipo de projeto e do ritmo de aprovações. Landing pages são as mais rápidas; sistemas são construídos em ciclos curtos, com entregas frequentes. O prazo fica registrado na proposta.",
      links: [talkToSpecialistLink],
    },
  },
  {
    keys: ["projeto", "portfolio", "case", "trabalhos", "exemplos", "clientes"],
    answer: {
      text: "Você encontra os nossos projetos na página de Projetos, com o desafio, o processo e o que foi entregue em cada um.",
      links: [
        {
          label: "Ver projetos",
          to: "/projetos",
        },
      ],
    },
  },
  {
    keys: ["quem", "sobre", "time", "equipe", "socios", "empresa", "netuno"],
    answer: {
      text: "A Netuno é um estúdio de design e tecnologia de Curitiba, formado por três sócios especialistas em UI/UX, front-end e back-end. Fazemos landing pages, sites, e-commerce, sistemas e IA para negócios que querem crescer.",
      links: [
        {
          label: "Sobre nós",
          to: "/sobre",
        },
      ],
    },
  },
  {
    keys: ["onde", "curitiba", "endereco", "cidade", "remoto", "presencial", "parana"],
    answer: {
      text: "Somos de Curitiba, PR. Atendemos negócios da região presencialmente quando faz sentido, e clientes de qualquer lugar do Brasil de forma remota.",
      links: [talkToSpecialistLink],
    },
  },
  {
    keys: ["suporte", "manutencao", "hospedagem", "dominio", "depois", "atualizar", "alteracao"],
    answer: {
      text: "Depois do lançamento, seguimos juntos: temos planos mensais de manutenção, suporte e evolução. Domínio, hospedagem, código e design ficam sempre no nome da sua empresa.",
      links: [
        {
          label: "Ver soluções",
          to: "/solucoes",
        },
      ],
    },
  },
  {
    keys: ["tecnologia", "stack", "react", "next", "node", ".net", "java", "wordpress", "framework"],
    answer: {
      text: "Escolhemos a tecnologia pelo problema: React e Next.js no front-end; Node.js, .NET ou Java no back-end; PostgreSQL ou SQL Server nos dados; e modelos de IA como OpenAI e Claude nas automações.",
      links: [
        {
          label: "Sistemas sob medida",
          to: "/solucoes/sistemas",
        },
      ],
    },
  },
  {
    keys: ["clinica", "consultorio", "medico", "psicologo", "nutricionista", "dentista", "saude", "terapeuta"],
    answer: {
      text: "Para clínicas e consultórios, o que mais funciona é uma landing page com agendamento online e lembretes automáticos no WhatsApp, que reduzem as faltas. Se a agenda já é complexa, um sistema sob medida resolve.",
      links: [
        {
          label: "Landing pages",
          to: "/solucoes/landing-pages",
        },
        {
          label: "Sistemas",
          to: "/solucoes/sistemas",
        },
      ],
    },
  },
  {
    keys: ["salao", "estudio", "beleza", "barbearia", "estetica", "personal"],
    answer: {
      text: "Para salões e estúdios, um assistente de IA no WhatsApp que mostra horários livres e agenda sozinho costuma trazer o maior ganho, junto de uma página com serviços e preços.",
      links: [
        {
          label: "IA & automações",
          to: "/solucoes/ia",
        },
        talkToSpecialistLink,
      ],
    },
  },
  {
    keys: ["oficina", "mecanica", "carro", "automotivo", "funilaria"],
    answer: {
      text: "Para oficinas, um sistema de ordens de serviço com orçamento aprovado online e aviso automático ao cliente em cada etapa acaba com as ligações de “o carro está pronto?”.",
      links: [
        {
          label: "Sistemas sob medida",
          to: "/solucoes/sistemas",
        },
        talkToSpecialistLink,
      ],
    },
  },
  {
    keys: [
      "pagamentos",
      "meio de pagamento",
      "integrar pagamento",
      "gateway",
      "cobranca",
      "recorrencia",
      "assinatura",
      "boleto",
      "split",
      "conciliacao",
      "fintech",
    ],
    answer: {
      text: "Fazemos, sim. Integramos Pix, cartão e boleto ao seu site ou sistema, com cobrança recorrente, divisão de valores entre parceiros e conciliação automática, usando o gateway que fizer mais sentido para o seu negócio.",
      links: [
        {
          label: "Sistemas sob medida",
          to: "/solucoes/sistemas",
        },
        talkToSpecialistLink,
      ],
    },
  },
  {
    keys: ["contato", "falar", "telefone", "email", "e-mail", "reuniao", "conversar", "humano"],
    answer: {
      text: "É só preencher o formulário de contato que um especialista da Netuno fala com você, sem compromisso. Se preferir, chame a gente no WhatsApp.",
      links: [talkToSpecialistLink],
    },
  },
  {
    keys: ["vaga", "trabalhar", "emprego", "estagio", "carreira"],
    answer: {
      text: "No momento não temos vagas abertas, mas gostamos de conhecer gente boa. Mande uma mensagem pelo contato contando um pouco sobre você.",
      links: [talkToSpecialistLink],
    },
  },
  {
    keys: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "hey", "e ai"],
    answer: {
      text: `Oi! Eu sou o ${ASSISTANT_NAME}, o assistente da Netuno. Posso explicar as nossas soluções, mostrar projetos ou ajudar você a descobrir por onde começar. O que você precisa?`,
      links: [
        {
          label: "Soluções",
          to: "/solucoes",
        },
        {
          label: "Projetos",
          to: "/projetos",
        },
      ],
    },
  },
];

/**
 * Escolhe a resposta cuja lista de palavras-chave tem mais acertos na pergunta.
 * Palavras-chave de até 3 letras precisam aparecer como palavra inteira; as maiores de 6 letras valem 2 pontos.
 * Sem nenhum acerto, devolve uma resposta genérica.
 */
export function findAssistantAnswer(question: string): AssistantAnswer {
  const paddedQuestion = ` ${normalizeSearchText(question)} `;
  let bestEntry: AssistantAnswerEntry | null = null;
  let bestScore = 0;

  for (const entry of assistantAnswers) {
    let score = 0;
    for (const key of entry.keys) {
      const normalizedKey = normalizeSearchText(key);
      const matches =
        normalizedKey.length <= 3
          ? new RegExp(`[^a-z]${normalizedKey.replace(".", "\\.")}[^a-z]`).test(paddedQuestion)
          : paddedQuestion.includes(normalizedKey);
      if (matches) {
        score += normalizedKey.length > 6 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry) return bestEntry.answer;
  return {
    text: "Boa pergunta! Não tenho essa resposta exata aqui, mas um especialista da Netuno pode ajudar. Enquanto isso, posso falar sobre landing pages, sites, e-commerce, sistemas sob medida ou IA.",
    links: [
      talkToSpecialistLink,
      {
        label: "Ver soluções",
        to: "/solucoes",
      },
    ],
  };
}

export const assistantExamplePrompts: string[] = [
  "Quero uma landing page para a minha clínica",
  "Vocês fazem loja virtual com Pix?",
  "Preciso de um sistema de agendamento",
  "IA para atender no WhatsApp",
  "Me mostre projetos",
  "Quanto custa um site?",
  "Como vocês trabalham?",
];
