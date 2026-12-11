"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useInView } from "@/lib/hooks";

/** Mensagem da conversa: quem enviou (`true` = a empresa) e o texto. */
type ChatMessage = readonly [isFromBusiness: boolean, text: string];

/** Celular com uma conversa de WhatsApp que se escreve sozinha quando entra na tela. */
export function WhatsAppChatMockup() {
  const [containerRef, isInView] = useInView({
    threshold: 0.3,
  });
  const messages: readonly ChatMessage[] = [
    [false, "Oi! Vocês têm horário para limpeza de pele essa semana?"],
    [true, "Oi, Marina! Tenho quinta às 14h ou sexta às 10h30. Qual fica melhor? 😊"],
    [false, "Sexta às 10h30!"],
    [true, "Prontinho: sexta, 10h30, com a Bruna. Te mando um lembrete na véspera ✨"],
  ];
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!isInView || visibleCount >= messages.length) return;
    const timeoutId = setTimeout(() => setVisibleCount((count) => count + 1), visibleCount === 0 ? 400 : 1300);
    return () => clearTimeout(timeoutId);
  }, [isInView, visibleCount, messages.length]);

  // A próxima mensagem é da empresa: mostra "digitando…" enquanto ela não aparece.
  const isTyping = visibleCount < messages.length && visibleCount % 2 === 1;

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <div className="absolute left-1/2 top-[12px] h-[456px] w-[250px] -translate-x-1/2 overflow-hidden rounded-[34px] border-[7px] border-[#10101a] bg-[#efeae2] shadow-[0_40px_70px_-30px_rgba(7,7,48,.6)]">
        <div className="flex items-center gap-[8px] bg-[#075e54] px-[12px] pb-[10px] pt-[16px] text-white">
          <i className="grid h-[28px] w-[28px] place-items-center rounded-full bg-[#dcf8c6] text-[12px] not-italic text-[#075e54]">
            ✦
          </i>
          <div className="text-[11px] leading-tight">
            <b className="block">Studio Nara</b>
            <span className="text-[9px] opacity-80">{isTyping ? "digitando…" : "online"}</span>
          </div>
        </div>
        <div className="flex flex-col gap-[7px] px-[10px] pt-[12px]">
          {messages.slice(0, visibleCount).map(([isFromBusiness, text], index) => (
            <div
              className={`msg-in max-w-[84%] rounded-[10px] px-[9px] py-[7px] text-[10.5px] leading-[1.4] shadow-[0_1px_1px_rgba(0,0,0,.08)] ${isFromBusiness ? "self-start bg-white" : "self-end bg-[#dcf8c6]"}`}
              key={index}
            >
              {text}
            </div>
          ))}
          {isTyping && (
            <div className="flex w-max gap-[3px] rounded-[10px] bg-white px-[10px] py-[9px]">
              {[0, 1, 2].map((dot) => (
                <i
                  className="typing-dot h-[5px] w-[5px] rounded-full bg-[#9a9aa3]"
                  style={{
                    animationDelay: `${dot * 0.15}s`,
                  }}
                  key={dot}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <div
        className="absolute left-[60px] top-[120px] rounded-[12px] bg-white px-[14px] py-[10px] text-[11px] shadow-[0_18px_36px_-16px_rgba(7,7,48,.35)] transition-all duration-700"
        style={{
          opacity: visibleCount >= 2 ? 1 : 0,
          transform: visibleCount >= 2 ? "none" : "translateY(8px)",
        }}
      >
        <span className="text-[#7a7a83]">Tempo de resposta</span>
        <b className="block text-[16px]">3 segundos</b>
      </div>
      <div
        className="absolute right-[56px] top-[260px] rounded-[12px] bg-white px-[14px] py-[10px] text-[11px] shadow-[0_18px_36px_-16px_rgba(7,7,48,.35)] transition-all duration-700"
        style={{
          opacity: visibleCount >= 4 ? 1 : 0,
          transform: visibleCount >= 4 ? "none" : "translateY(8px)",
        }}
      >
        <span className="text-[#1ba573]">● Agendado na agenda</span>
        <b className="block text-[14px]">Sexta · 10h30 · Bruna</b>
      </div>
    </div>
  );
}

/** Cartão de uma etapa do fluxo de automação, posicionado por `position`. */
function renderFlowNode(title: string, description: string, position: CSSProperties, color = "#1d1df4") {
  return (
    <div
      className="absolute w-[168px] rounded-[12px] border border-[#e8e6e1] bg-white p-[10px] text-[10px] shadow-[0_14px_30px_-18px_rgba(7,7,48,.35)]"
      style={position}
    >
      <span className="flex items-center gap-[6px] font-semibold text-[#10101a]">
        <i
          className="h-[16px] w-[16px] rounded-[5px]"
          style={{
            background: color,
          }}
        />
        {title}
      </span>
      <span className="mt-[4px] block text-[#7a7a83]">{description}</span>
    </div>
  );
}

/** Quadro de um fluxo de automação (mensagem → IA → agenda/equipe/CRM) com conexões animadas. */
export function AutomationFlowMockup() {
  return (
    <div
      className="relative h-full w-full rounded-[14px] bg-[#fbfaf8] shadow-[0_30px_60px_-25px_rgba(7,7,48,.45),0_0_0_1px_rgba(16,16,26,.08)]"
      style={{
        backgroundImage: "radial-gradient(#dedbd4 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 760 480" fill="none">
        <style>{`.fl{stroke:#1d1df4;stroke-width:1.6;stroke-dasharray:5 6;animation:flow 1.4s linear infinite}@keyframes flow{to{stroke-dashoffset:-22}}`}</style>
        <path className="fl" d="M206 104 C 260 104, 260 104, 300 104" />
        <path className="fl" d="M468 104 C 520 104, 520 70, 560 70" />
        <path className="fl" d="M468 104 C 520 104, 520 196, 560 196" />
        <path className="fl" d="M384 140 C 384 220, 384 250, 384 300" />
        <path className="fl" d="M644 236 C 644 300, 560 340, 470 340" />
      </svg>
      {renderFlowNode(
        "Nova mensagem",
        "WhatsApp · Instagram",
        {
          left: 38,
          top: 72,
        },
        "#25d366",
      )}
      {renderFlowNode(
        "IA entende o pedido",
        "Dúvida, orçamento ou agenda",
        {
          left: 300,
          top: 72,
        },
        "#1d1df4",
      )}
      {renderFlowNode(
        "Agenda no sistema",
        "Horário livre reservado",
        {
          left: 560,
          top: 38,
        },
        "#6a4dff",
      )}
      {renderFlowNode(
        "Avisa a equipe",
        "Quando precisa de um humano",
        {
          left: 560,
          top: 164,
        },
        "#e5a00d",
      )}
      {renderFlowNode(
        "Atualiza o CRM",
        "Lead com origem e histórico",
        {
          left: 300,
          top: 300,
        },
        "#10101a",
      )}
      <div className="absolute bottom-[30px] left-[38px] rounded-[12px] bg-[#10101a] px-[14px] py-[10px] text-[10px] text-white">
        <span className="opacity-70">Esta semana</span>
        <b className="block text-[16px]">312 tarefas automáticas</b>
      </div>
    </div>
  );
}
