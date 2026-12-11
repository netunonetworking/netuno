/** Dados cadastrais e endereço da empresa. */
export type CompanyInfo = {
  tradeName: string;
  cnpj: string;
  street: string;
  complement: string;
  district: string;
  city: string;
  cep: string;
};

/** Configuração global do site (contato, redes sociais, empresa). */
export type SiteConfig = {
  name: string;
  tagline: string;
  city: string;
  /** Vazio quando não há e-mail público. */
  email: string;
  whatsapp: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  socials: {
    instagram: string;
    youtube: string;
  };
  cta: string;
  year: number;
  url: string;
  company: CompanyInfo;
};

/** Endereço da empresa já formatado para exibição. */
export type CompanyAddress = {
  short: string;
  full: string;
  /** Busca do endereço no Google Maps. */
  map: string;
};

export const WHATSAPP_NUMBER = "554187444619";

export const siteConfig: SiteConfig = {
  name: "Netuno",
  tagline: "Sites, sistemas e IA para o seu negócio crescer",
  city: "Curitiba, PR",
  email: "",
  whatsapp: WHATSAPP_NUMBER,
  whatsappDisplay: "(41) 8744-4619",
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1!%20Gostaria%20de%20entender%20como%20a%20Netuno%20pode%20ajudar%20minha%20empresa.`,
  socials: {
    instagram: "https://www.instagram.com/netunotech",
    youtube: "https://www.youtube.com/@netunotech",
  },
  cta: "Falar com especialista",
  year: 2026,
  url: "https://netunotech.com",
  company: {
    tradeName: "NetunoTech",
    cnpj: "70.371.313/0001-31",
    street: "Rua Visconde do Rio Branco, 1488",
    complement: "Conjunto 909, 9º andar, Edifício Universe Life Square",
    district: "Centro",
    city: "Curitiba/PR",
    cep: "80420-210",
  },
};

const { company } = siteConfig;

export const companyFullAddress = `${company.street}, ${company.complement}, ${company.district}, ${company.city}, CEP ${company.cep}`;

const mapsQuery = `${company.street}, ${company.district}, Curitiba - PR, ${company.cep}`;

export const companyAddress: CompanyAddress = {
  short: `${company.street}, cj. 909 · ${company.district}, ${company.city}`,
  full: companyFullAddress,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
};
