"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { NetunoSymbol } from "@/components/brand/netuno-logo";
import { ArrowUp, ArrowUpRight, CornerDownLeft, Sparkles, X } from "@/components/icons";
import { useLayout } from "@/components/layout/layout-context";
import { PrimaryButton } from "@/components/ui/buttons";
import {
  ASSISTANT_NAME,
  assistantExamplePrompts,
  findAssistantAnswer,
  type AssistantLink,
} from "@/data/assistant";
import { solutionSummaries } from "@/data/solutions";
import { Link, useRouter } from "@/lib/router";
import { siteConfig } from "@/lib/site";

/** Página listada na paleta quando a busca começa com "/". */
export type CommandPalettePage = {
  label: string;
  to: string;
};

export const commandPalettePages: CommandPalettePage[] = [
  {
    label: "Início",
    to: "/",
  },
  {
    label: "Soluções",
    to: "/solucoes",
  },
  ...solutionSummaries.map((solution) => ({
    label: solution.name,
    to: `/solucoes/${solution.slug}`,
  })),
  {
    label: "Projetos",
    to: "/projetos",
  },
  {
    label: "Sobre nós",
    to: "/sobre",
  },
  {
    label: "Contato",
    to: "/contato",
  },
];

/** Atalhos do bloco "Navegue", exibido enquanto a conversa está vazia. */
const quickNavigationLinks: CommandPalettePage[] = [
  {
    label: "Projetos",
    to: "/projetos",
  },
  {
    label: "Sobre nós",
    to: "/sobre",
  },
  {
    label: "Soluções",
    to: "/solucoes",
  },
  {
    label: "Contato",
    to: "/contato",
  },
];

/** Mensagem da conversa com o assistente. */
export type AssistantChatMessage =
  | {
      role: "user";
      text: string;
    }
  | {
      role: "bot";
      /** Texto já "digitado"; vazio enquanto o assistente pesquisa. */
      text: string;
      links?: AssistantLink[];
      /** Verdadeiro quando o texto terminou de ser digitado. */
      done?: boolean;
    };

export function AssistantCommandPalette() {
  const { paletteOpen, paletteQuery, closePalette } = useLayout();
  const { path } = useRouter();
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<AssistantChatMessage[]>([]);
  const [isAnswering, setIsAnswering] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paletteOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- ao abrir, a busca recebe o texto pedido por quem abriu a paleta, junto com o foco e o bloqueio da rolagem
      setQuery(paletteQuery);
      setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [paletteOpen, paletteQuery]);

  useEffect(() => {
    closePalette();
  }, [path, closePalette]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePalette();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closePalette]);

  useEffect(() => {
    scrollAreaRef.current?.scrollTo({
      top: scrollAreaRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const ask = (question: string) => {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || isAnswering) return;

    setQuery("");
    setIsAnswering(true);
    setMessages((current) => [
      ...current,
      {
        role: "user",
        text: trimmedQuestion,
      },
      {
        role: "bot",
        text: "",
      },
    ]);

    const answer = findAssistantAnswer(trimmedQuestion);
    setTimeout(() => {
      let typedLength = 0;
      const fullText = answer.text;

      const typeNextChunk = () => {
        typedLength = Math.min(fullText.length, typedLength + 3);
        setMessages((current) => {
          const next = [...current];
          next[next.length - 1] = {
            role: "bot",
            text: fullText.slice(0, typedLength),
            links: answer.links,
            done: typedLength >= fullText.length,
          };
          return next;
        });
        if (typedLength < fullText.length) {
          setTimeout(typeNextChunk, 14);
        } else {
          setIsAnswering(false);
        }
      };

      typeNextChunk();
    }, 900);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.startsWith("/")) ask(query);
  };

  if (!paletteOpen) return null;

  const isPageSearch = query.startsWith("/");
  const matchingPages = isPageSearch
    ? commandPalettePages.filter((page) => page.label.toLowerCase().includes(query.slice(1).toLowerCase()))
    : [];
  const hasMessages = messages.length > 0;

  return (
    <div className="fixed inset-0 z-[80]">
      <div className="fade-in absolute inset-0 bg-ink/30 backdrop-blur-[3px]" onClick={closePalette} />
      <div className="panel-in relative mx-auto mt-[8vh] flex max-h-[80vh] w-[min(700px,calc(100%-24px))] flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_50px_100px_-30px_rgba(7,7,48,.55)]">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-ink/8 px-5 py-4">
          <Sparkles className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.8} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              hasMessages ? `Pergunte mais ao ${ASSISTANT_NAME}` : "Pergunte, busque ou digite / para ver as páginas"
            }
            className="min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-ink-muted"
            aria-label="Pergunta"
          />
          <button
            type="submit"
            aria-label="Enviar pergunta"
            className="grid h-9 w-9 place-items-center rounded-[10px] bg-ink text-white transition-colors hover:bg-brand disabled:opacity-40"
            disabled={!query.trim() || isPageSearch}
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label="Fechar"
            onClick={closePalette}
            className="grid h-9 w-9 place-items-center rounded-[10px] text-ink-muted hover:bg-sand"
          >
            <X className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </form>
        <div ref={scrollAreaRef} className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
          {isPageSearch ? (
            <div>
              <p className="eyebrow mb-3">Páginas</p>
              <div className="grid gap-1">
                {matchingPages.map((page) => (
                  <Link
                    to={page.to}
                    className="group flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[15px] font-medium hover:bg-sand"
                    key={page.to}
                  >
                    {page.label}
                    <ArrowUpRight className="h-4 w-4 text-sand-4 group-hover:text-brand" />
                  </Link>
                ))}
                {!matchingPages.length && (
                  <p className="px-3 text-[14px] text-ink-muted">Nenhuma página com esse nome.</p>
                )}
              </div>
            </div>
          ) : hasMessages ? (
            <div className="flex flex-col gap-4">
              {messages.map((message, index) =>
                message.role === "user" ? (
                  <div
                    className="msg-in max-w-[85%] self-end rounded-[16px] rounded-br-[6px] bg-sand-2 px-4 py-2.5 text-[15px]"
                    key={index}
                  >
                    {message.text}
                  </div>
                ) : (
                  <div className="msg-in flex max-w-[92%] gap-3" key={index}>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-mist">
                      <NetunoSymbol className="h-3.5 w-auto" />
                    </span>
                    <div className="min-w-0 pt-1">
                      <p className="text-[12px] font-semibold text-ink-muted">{ASSISTANT_NAME}</p>
                      {message.text ? (
                        <p className="mt-0.5 text-[15px] leading-relaxed text-ink-soft">{message.text}</p>
                      ) : (
                        <p className="text-searching mt-0.5 text-[15px] font-medium">Pesquisando no site da Netuno…</p>
                      )}
                      {message.done && message.links && (
                        <div className="fade-in mt-3 flex flex-wrap gap-2">
                          {message.links.map((link) => (
                            <Link
                              to={link.to}
                              className="inline-flex items-center gap-1 rounded-full border border-ink/10 px-3 py-1.5 text-[13px] font-semibold hover:border-brand hover:text-brand"
                              key={link.to + link.label}
                            >
                              {link.label}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ),
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <p className="eyebrow mb-3">Navegue</p>
                <div className="flex flex-wrap gap-2">
                  {quickNavigationLinks.map((link) => (
                    <Link
                      to={link.to}
                      className="rounded-full border border-ink/10 bg-sand px-3.5 py-1.5 text-[14px] font-medium hover:border-brand hover:text-brand"
                      key={link.to}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="eyebrow mb-2">
                  {"Pergunte ao "}
                  {ASSISTANT_NAME}
                </p>
                <div className="grid gap-0.5">
                  {assistantExamplePrompts.slice(0, 5).map((prompt) => (
                    <button
                      type="button"
                      onClick={() => ask(prompt)}
                      className="group flex items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[15px] text-ink-soft hover:bg-sand hover:text-ink"
                      key={prompt}
                    >
                      {prompt}
                      <CornerDownLeft className="h-4 w-4 text-sand-3 group-hover:text-brand" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-ink/8 bg-sand/60 px-5 py-3">
          <p className="hidden text-[12.5px] text-ink-muted sm:block">
            <kbd className="rounded border border-ink/15 bg-white px-1.5 py-0.5 text-[11px]">Enter</kbd>
            {" para perguntar ·"}
            {" "}
            <kbd className="rounded border border-ink/15 bg-white px-1.5 py-0.5 text-[11px]">Esc</kbd>
            {" para fechar"}
          </p>
          <PrimaryButton to="/contato" size="sm" className="ml-auto">
            {siteConfig.cta}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
