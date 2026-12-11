import { WHATSAPP_NUMBER } from "@/lib/site";

/** Dados preenchidos no formulário de contato. */
export type LeadPayload = {
  nome: string;
  email: string;
  empresa: string;
  cargo: string;
  setor: string;
  tamanho: string;
  interesses: string[];
  telefone: string;
  desafio: string;
};

/**
 * Monta a mensagem que o visitante envia para a Netuno pelo WhatsApp.
 * Campos opcionais vazios ficam de fora; `*texto*` sai em negrito no WhatsApp.
 */
export function formatLeadMessage(lead: LeadPayload): string {
  const fields: [label: string, value: string][] = [
    ["Nome", lead.nome],
    ["E-mail", lead.email],
    ["Telefone", lead.telefone],
    ["Empresa", lead.empresa],
    ["Cargo", lead.cargo],
    ["Setor", lead.setor],
    ["Tamanho da empresa", lead.tamanho],
    ["O que procuro", lead.interesses.join(", ")],
  ];
  const lines = fields.filter(([, value]) => value).map(([label, value]) => `*${label}:* ${value}`);
  if (lead.desafio) lines.push("", "*Desafio:*", lead.desafio);
  return ["Olá! Vim pelo site da Netuno e quero falar com um especialista.", "", ...lines].join("\n");
}

/** Link que abre a conversa com a Netuno no WhatsApp, com a mensagem do lead já escrita. */
export function getLeadWhatsAppUrl(lead: LeadPayload): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatLeadMessage(lead))}`;
}
