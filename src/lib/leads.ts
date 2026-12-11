/** Dados enviados pelo formulário de contato. */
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
  origem: string;
};

export type LeadSubmissionResult = {
  ok: boolean;
  /** `true` enquanto não há endpoint real: o lead só é registrado no console. */
  demo: boolean;
};

/** Envia um lead. Por enquanto roda em modo demonstração (só registra no console). */
export async function submitLead(lead: LeadPayload): Promise<LeadSubmissionResult> {
  console.info("[Netuno] Lead (modo demonstração):", lead);
  await new Promise((resolve) => setTimeout(resolve, 900));
  return {
    ok: true,
    demo: true,
  };
}
