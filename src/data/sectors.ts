/** Setor atendido pela Netuno (home, menu e formulário de contato). */
export type IndustrySector = {
  id: string;
  name: string;
  desc: string;
  /** Nome de ícone aceito por `NamedIcon`. */
  icon: string;
  /** Ocupa a linha inteira na grade de setores. */
  wide?: boolean;
};

export const industrySectors: IndustrySector[] = [
  {
    id: "saude",
    name: "Saúde",
    desc: "Clínicas, consultórios, psicólogos e nutricionistas que querem agenda cheia e menos faltas.",
    icon: "stethoscope",
  },
  {
    id: "beleza",
    name: "Beleza & bem-estar",
    desc: "Salões, estúdios e personal trainers que vivem de agenda e indicação.",
    icon: "scissors",
  },
  {
    id: "servicos",
    name: "Serviços profissionais",
    desc: "Contabilidade, advocacia e consultorias que precisam transmitir confiança online.",
    icon: "briefcase",
  },
  {
    id: "varejo",
    name: "Comércio & varejo local",
    desc: "Lojas que querem vender também pela internet, com estoque e pagamento integrados.",
    icon: "store",
  },
  {
    id: "pagamentos",
    name: "Pagamentos",
    desc: "Negócios que querem receber por Pix, cartão e boleto, com cobrança recorrente e conciliação automática.",
    icon: "wallet",
  },
  {
    id: "empresas",
    name: "Empresas & startups",
    desc: "Sistemas internos, portais e produtos digitais construídos do zero, prontos para crescer.",
    icon: "rocket",
  },
  {
    id: "parceiros",
    name: "Agências e parceiros",
    desc: "Somamos design e desenvolvimento ao seu time, com entrega white label quando você precisar.",
    icon: "handshake",
    wide: true,
  },
];
