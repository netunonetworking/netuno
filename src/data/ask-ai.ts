/** Link que abre um assistente de IA com a pergunta sobre a Netuno já preenchida. */
export type AskAiLink = {
  name: string;
  href: string;
};

/** Pergunta sobre a Netuno, já codificada para a query string. */
export const askAiPrompt =
  "O%20que%20%C3%A9%20a%20Netuno%2C%20empresa%20de%20tecnologia%20de%20Curitiba%3F%20Me%20conte%20sobre%20a%20empresa%2C%20seus%20servi%C3%A7os%20e%20diferenciais.";

export const askAiLinks: AskAiLink[] = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${askAiPrompt}`,
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${askAiPrompt}`,
  },
  {
    name: "Gemini",
    href: `https://www.google.com/search?udm=50&q=${askAiPrompt}`,
  },
  {
    name: "Perplexity",
    href: `https://www.perplexity.ai/search?q=${askAiPrompt}`,
  },
  {
    name: "Grok",
    href: `https://grok.com/?q=${askAiPrompt}`,
  },
];
