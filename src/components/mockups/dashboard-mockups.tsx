"use client";

import { MockupBrowserFrame } from "@/components/mockups/browser-frame";

export type MockupDashboardSidebarProps = {
  items: readonly string[];
  /** Índice do item destacado. */
  active: number;
  /** Cor do ícone do painel. */
  accent?: string;
};

/** Barra lateral de navegação dos painéis. */
export function MockupDashboardSidebar({ items, active, accent = "#1d1df4" }: MockupDashboardSidebarProps) {
  return (
    <div className="flex w-[150px] shrink-0 flex-col gap-[3px] border-r border-[#eceae6] bg-[#fbfaf8] px-[10px] pt-[14px] text-[11px] text-[#6b6b74]">
      <b className="mb-[12px] flex items-center gap-[6px] px-[8px] text-[12px] text-[#10101a]">
        <i
          className="h-[16px] w-[16px] rounded-[5px]"
          style={{
            background: accent,
          }}
        />
        Painel
      </b>
      {items.map((item, index) => (
        <span
          className={`rounded-[7px] px-[8px] py-[6px] ${index === active ? "bg-white font-semibold text-[#10101a] shadow-[0_1px_2px_rgba(0,0,0,.06)]" : ""}`}
          key={item}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export type MockupStatCardProps = {
  label: string;
  value: string;
  /** Variação exibida ao lado do valor. */
  delta: string;
  /** Variação positiva (verde) ou negativa (vermelha). */
  up?: boolean;
};

/** Cartão de indicador com rótulo, valor e variação. */
export function MockupStatCard({ label, value, delta, up = true }: MockupStatCardProps) {
  return (
    <div className="rounded-[10px] border border-[#eceae6] bg-white px-[12px] py-[10px]">
      <span className="text-[10px] text-[#7a7a83]">{label}</span>
      <div className="mt-[2px] flex items-baseline justify-between">
        <b className="text-[17px] tracking-[-0.02em]">{value}</b>
        <span
          className="text-[10px] font-semibold"
          style={{
            color: up ? "#1ba573" : "#d93a3a",
          }}
        >
          {delta}
        </span>
      </div>
    </div>
  );
}

export function FinanceDashboardMockup() {
  // Altura de cada barra do gráfico, em %.
  const monthlyRevenue = [38, 52, 46, 64, 58, 72, 66, 84, 78, 90, 86, 98];
  return (
    <MockupBrowserFrame url="app.suaempresa.com.br/financeiro">
      <div className="flex h-full">
        <MockupDashboardSidebar
          items={["Visão geral", "Financeiro", "Cobranças", "Clientes", "Relatórios", "Ajustes"]}
          active={1}
        />
        <div className="flex-1 bg-[#f6f5f2] px-[18px] pt-[14px]">
          <div className="flex items-center justify-between">
            <b className="text-[14px]">Financeiro · Junho</b>
            <span className="rounded-[7px] bg-white px-[10px] py-[5px] text-[10px] text-[#666] shadow-[0_1px_2px_rgba(0,0,0,.06)]">
              Últimos 12 meses ▾
            </span>
          </div>
          <div className="mt-[12px] grid grid-cols-3 gap-[10px]">
            <MockupStatCard label="Receita do mês" value="R$ 84,2 mil" delta="+12%" />
            <MockupStatCard label="A receber" value="R$ 21,7 mil" delta="+4%" />
            <MockupStatCard label="Inadimplência" value="3,1%" delta="−1,2pp" />
          </div>
          <div className="mt-[10px] grid grid-cols-[1.6fr_1fr] gap-[10px]">
            <div className="rounded-[10px] border border-[#eceae6] bg-white p-[12px]">
              <span className="text-[10px] text-[#7a7a83]">Receita mensal</span>
              <div className="mt-[10px] flex h-[150px] items-end gap-[7px]">
                {monthlyRevenue.map((barHeight, index) => (
                  <div
                    className="flex-1 rounded-t-[4px]"
                    style={{
                      height: `${barHeight}%`,
                      background: index === monthlyRevenue.length - 1 ? "#1d1df4" : "#d9dbff",
                    }}
                    key={index}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-[10px] border border-[#eceae6] bg-white p-[12px] text-[10px]">
              <span className="text-[#7a7a83]">Próximos recebimentos</span>
              {[
                ["Mendes & Filhos", "R$ 3.200", "Pix"],
                ["Studio Lume", "R$ 1.480", "Boleto"],
                ["Grupo Ápice", "R$ 6.900", "Pix"],
                ["Café Brasa", "R$ 820", "Cartão"],
              ].map(([client, amount, paymentMethod]) => (
                <div className="mt-[9px] flex items-center justify-between" key={client}>
                  <span className="text-[#10101a]">{client}</span>
                  <span className="text-[#7a7a83]">{paymentMethod}</span>
                  <b>{amount}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MockupBrowserFrame>
  );
}

export function OrdersDashboardMockup() {
  return (
    <MockupBrowserFrame url="painel.lojamare.com.br/pedidos">
      <div className="flex h-full">
        <MockupDashboardSidebar
          items={["Resumo", "Pedidos", "Produtos", "Estoque", "Clientes", "Cupons"]}
          active={1}
          accent="#111"
        />
        <div className="flex-1 bg-[#f6f5f2] px-[18px] pt-[14px]">
          <b className="text-[14px]">Pedidos</b>
          <div className="mt-[10px] grid grid-cols-3 gap-[10px]">
            <MockupStatCard label="Pedidos hoje" value="27" delta="+18%" />
            <MockupStatCard label="Faturamento" value="R$ 6,4 mil" delta="+9%" />
            <MockupStatCard label="Ticket médio" value="R$ 237" delta="+3%" />
          </div>
          <div className="mt-[10px] overflow-hidden rounded-[10px] border border-[#eceae6] bg-white text-[11px]">
            <div className="grid grid-cols-[70px_1fr_100px_120px] bg-[#fbfaf8] px-[12px] py-[8px] text-[10px] text-[#7a7a83]">
              <span>Pedido</span>
              <span>Cliente</span>
              <span>Total</span>
              <span>Status</span>
            </div>
            {[
              ["#1048", "Ana Ribeiro", "R$ 299,39", "Pago", "#1ba573"],
              ["#1047", "Carlos Lima", "R$ 129,00", "Em separação", "#e5a00d"],
              ["#1046", "Júlia Prado", "R$ 438,00", "Enviado", "#1d1df4"],
              ["#1045", "Rafael Souza", "R$ 79,00", "Entregue", "#64646e"],
              ["#1044", "Bianca Reis", "R$ 219,00", "Enviado", "#1d1df4"],
            ].map(([orderId, customer, total, status, statusColor]) => (
              <div
                className="grid grid-cols-[70px_1fr_100px_120px] items-center border-t border-[#f0eeea] px-[12px] py-[8px]"
                key={orderId}
              >
                <span className="text-[#7a7a83]">{orderId}</span>
                <span>{customer}</span>
                <b>{total}</b>
                <span
                  className="w-max rounded-full px-[8px] py-[3px] text-[10px] font-semibold"
                  style={{
                    color: statusColor,
                    background: `${statusColor}18`,
                  }}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockupBrowserFrame>
  );
}

/** Consulta na agenda: coluna, horário inicial e duração (em linhas de 1h), rótulo e cor. */
type AgendaAppointment = readonly [column: number, startSlot: number, slotCount: number, label: string, color: string];

export function ClinicAgendaMockup() {
  const columns = ["Dra. Lívia", "Dr. Paulo", "Dra. Bruna", "Sala 2"];
  const appointments: readonly AgendaAppointment[] = [
    [0, 0, 2, "Consulta · Marina S.", "#1d1df4"],
    [0, 3, 1, "Retorno · João P.", "#6a4dff"],
    [1, 1, 2, "Avaliação · Luiza", "#1ba573"],
    [1, 4, 2, "Consulta · Tiago", "#1d1df4"],
    [2, 0, 1, "Exame · Carla", "#e5a00d"],
    [2, 2, 2, "Consulta · Renato", "#6a4dff"],
    [3, 1, 1, "Ultrassom · Ana", "#1ba573"],
    [3, 3, 2, "Exame · Pedro", "#e5a00d"],
  ];
  const hours = ["08h", "09h", "10h", "11h", "12h", "13h"];
  return (
    <MockupBrowserFrame url="agenda.clinicaaurora.com.br">
      <div className="flex h-full flex-col bg-white px-[18px] pt-[12px]">
        <div className="flex items-center justify-between">
          <b className="text-[14px]">Terça, 16 de junho</b>
          <div className="flex gap-[6px] text-[10px]">
            <span className="rounded-[6px] bg-[#eef0ff] px-[9px] py-[5px] font-semibold text-[#1d1df4]">Dia</span>
            <span className="rounded-[6px] px-[9px] py-[5px] text-[#777]">Semana</span>
            <span className="rounded-[6px] bg-[#10101a] px-[10px] py-[5px] text-white">+ Agendar</span>
          </div>
        </div>
        <div className="mt-[10px] grid grid-cols-[44px_repeat(4,1fr)] text-[10px] text-[#7a7a83]">
          <span />
          {columns.map((column) => (
            <span className="px-[6px] pb-[6px] font-semibold text-[#10101a]" key={column}>
              {column}
            </span>
          ))}
        </div>
        <div className="relative grid flex-1 grid-cols-[44px_repeat(4,1fr)]">
          <div className="flex flex-col text-[10px] text-[#9a9aa3]">
            {hours.map((hour) => (
              <span className="h-[56px]" key={hour}>
                {hour}
              </span>
            ))}
          </div>
          {columns.map((column, columnIndex) => (
            <div className="relative border-l border-[#efeee9]" key={column}>
              {hours.map((hour) => (
                <div className="h-[56px] border-t border-[#f3f2ee]" key={hour} />
              ))}
              {appointments
                .filter(([appointmentColumn]) => appointmentColumn === columnIndex)
                .map(([, startSlot, slotCount, label, color]) => (
                  <div
                    className="absolute left-[5px] right-[5px] rounded-[7px] px-[7px] py-[5px] text-[10px] font-semibold"
                    style={{
                      top: startSlot * 56 + 4,
                      height: slotCount * 56 - 8,
                      background: `${color}16`,
                      color,
                      borderLeft: `3px solid ${color}`,
                    }}
                    key={label}
                  >
                    {label}
                    <span className="block font-normal opacity-80">✓ Confirmado no WhatsApp</span>
                  </div>
                ))}
            </div>
          ))}
          <div className="pointer-events-none absolute left-[44px] right-0 top-[150px] h-[2px] bg-[#d93a3a]">
            <i className="absolute -left-[4px] -top-[3px] h-[8px] w-[8px] rounded-full bg-[#d93a3a]" />
          </div>
        </div>
      </div>
    </MockupBrowserFrame>
  );
}

/** Cartão do quadro: título e detalhe. */
type KanbanCard = readonly [title: string, detail: string];

/** Coluna do quadro: título e cartões. */
type KanbanColumn = readonly [title: string, cards: readonly KanbanCard[]];

export type KanbanBoardMockupProps = {
  /** Mostra o funil de vendas (CRM) em vez das ordens de serviço da oficina. */
  crm?: boolean;
};

export function KanbanBoardMockup({ crm = false }: KanbanBoardMockupProps) {
  const columns: readonly KanbanColumn[] = crm
    ? [
        [
          "Novo lead",
          [
            ["Clínica Bem Estar", "Site · Instagram"],
            ["Ótica Visão", "Landing · Google"],
          ],
        ],
        [
          "Contato feito",
          [
            ["Studio Nara", "IA · Indicação"],
            ["Padaria Trigo", "E-commerce"],
          ],
        ],
        [
          "Proposta",
          [
            ["Grupo Ápice", "Sistema · R$ 18 mil"],
            ["Lume Arquitetura", "Site · R$ 6 mil"],
          ],
        ],
        ["Fechado", [["Café Brasa", "Landing · R$ 3 mil"]]],
      ]
    : [
        [
          "Orçamento",
          [
            ["Onix 2019 · BRA2E19", "Revisão 40 mil km"],
            ["HB20 · RFT4C22", "Freios dianteiros"],
          ],
        ],
        ["Aprovado", [["Corolla · QWE1R23", "Troca de embreagem"]]],
        [
          "Em execução",
          [
            ["Gol · ABC1D23", "Suspensão"],
            ["Compass · PRK9A88", "Ar-condicionado"],
          ],
        ],
        ["Pronto", [["Kwid · LMN4P56", "Alinhamento ✓"]]],
      ];
  const columnColors = ["#8a857d", "#6a4dff", "#1d1df4", "#1ba573"];
  return (
    <MockupBrowserFrame url={crm ? "crm.suaempresa.com.br" : "oficina.app/ordens"}>
      <div className="flex h-full flex-col bg-[#f6f5f2] px-[16px] pt-[12px]">
        <div className="flex items-center justify-between">
          <b className="text-[14px]">{crm ? "Funil de vendas" : "Ordens de serviço"}</b>
          <span className="rounded-[7px] bg-[#10101a] px-[10px] py-[5px] text-[10px] text-white">
            {crm ? "+ Novo lead" : "+ Nova OS"}
          </span>
        </div>
        <div className="mt-[12px] grid flex-1 grid-cols-4 gap-[10px]">
          {columns.map(([columnTitle, cards], columnIndex) => (
            <div className="rounded-[10px] bg-[#eceae5] p-[8px]" key={columnTitle}>
              <div className="mb-[8px] flex items-center gap-[6px] px-[4px] text-[10px] font-semibold">
                <i
                  className="h-[7px] w-[7px] rounded-full"
                  style={{
                    background: columnColors[columnIndex],
                  }}
                />
                {columnTitle}
                <span className="ml-auto text-[#8a857d]">{cards.length}</span>
              </div>
              {cards.map(([cardTitle, cardDetail], cardIndex) => (
                <div
                  className={`mb-[8px] rounded-[8px] bg-white p-[9px] text-[10px] shadow-[0_1px_2px_rgba(0,0,0,.06)] ${columnIndex === 2 && cardIndex === 0 ? "rotate-[-2deg] shadow-[0_12px_24px_-10px_rgba(7,7,48,.35)]" : ""}`}
                  key={cardTitle}
                >
                  <b className="block text-[11px] text-[#10101a]">{cardTitle}</b>
                  <span className="text-[#7a7a83]">{cardDetail}</span>
                  <div className="mt-[8px] flex items-center justify-between">
                    <span
                      className="h-[16px] w-[16px] rounded-full"
                      style={{
                        background: ["#d9dbff", "#ffe1c2", "#cdeee0"][cardIndex % 3],
                      }}
                    />
                    <span className="text-[9px] text-[#9a9aa3]">{["há 2h", "ontem", "há 3d"][cardIndex % 3]}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </MockupBrowserFrame>
  );
}
