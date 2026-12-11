"use client";

import { MockupBrowserFrame } from "@/components/mockups/browser-frame";

export function ClinicLandingMockup() {
  const brandColor = "#0e6b5c";
  return (
    <MockupBrowserFrame url="clinicaaurora.com.br">
      <div className="flex h-full flex-col bg-[#f7f5f0] px-[34px] pt-[18px]">
        <div className="flex items-center justify-between text-[11px] text-[#4c4a45]">
          <b
            className="text-[14px] tracking-tight"
            style={{
              color: brandColor,
            }}
          >
            ◐ aurora
          </b>
          <div className="flex gap-[18px]">
            <span>Tratamentos</span>
            <span>Equipe</span>
            <span>Convênios</span>
            <span>Dúvidas</span>
          </div>
          <span
            className="rounded-full px-[12px] py-[6px] text-white"
            style={{
              background: brandColor,
            }}
          >
            Agendar
          </span>
        </div>
        <div className="mt-[34px] grid grid-cols-[1.1fr_1fr] gap-[26px]">
          <div>
            <span
              className="rounded-full bg-[#e3eee9] px-[10px] py-[4px] text-[10px] font-semibold"
              style={{
                color: brandColor,
              }}
            >
              Atendimento humanizado
            </span>
            <h3 className="mt-[14px] text-[34px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#1c2422]">
              Cuidado que cabe na sua rotina
            </h3>
            <p className="mt-[12px] text-[12px] leading-[1.5] text-[#5d625f]">
              Consultas com especialistas, exames no mesmo lugar e horários que funcionam para você.
            </p>
            <div className="mt-[18px] flex gap-[8px] text-[12px] font-semibold">
              <span
                className="rounded-[9px] px-[16px] py-[10px] text-white"
                style={{
                  background: brandColor,
                }}
              >
                Agendar consulta
              </span>
              <span className="rounded-[9px] border border-[#cfd8d4] bg-white px-[16px] py-[10px] text-[#1c2422]">
                Falar no WhatsApp
              </span>
            </div>
            <div className="mt-[22px] flex gap-[22px] text-[#1c2422]">
              {[
                ["12", "especialidades"],
                ["4,9", "no Google"],
                ["Hoje", "tem horário"],
              ].map(([value, label]) => (
                <div key={label}>
                  <b className="block text-[18px] tracking-tight">{value}</b>
                  <span className="text-[10px] text-[#7b7f7c]">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div
              className="absolute inset-0 overflow-hidden rounded-[18px]"
              style={{
                background: "linear-gradient(160deg,#cfe3dc,#9cc5b8)",
              }}
            >
              <div className="absolute bottom-0 left-1/2 h-[200px] w-[170px] -translate-x-1/2 rounded-t-[90px] bg-[#f4f1ea]" />
              <div className="absolute bottom-[170px] left-1/2 h-[74px] w-[74px] -translate-x-1/2 rounded-full bg-[#e8c9a8]" />
              <div className="absolute bottom-[60px] left-1/2 h-[90px] w-[10px] -translate-x-[40px] rotate-[18deg] rounded-full bg-[#5c6f6a]" />
            </div>
            <div className="absolute -left-[22px] bottom-[26px] rounded-[12px] bg-white px-[12px] py-[10px] text-[10px] shadow-[0_14px_30px_-12px_rgba(0,0,0,.25)]">
              <span className="text-[#7b7f7c]">Próximo horário livre</span>
              <b className="block text-[13px] text-[#1c2422]">Hoje, 15h30</b>
            </div>
          </div>
        </div>
        <div className="absolute bottom-[18px] right-[18px] grid h-[40px] w-[40px] place-items-center rounded-full bg-[#25d366] text-[18px] text-white shadow-lg">
          ✆
        </div>
      </div>
    </MockupBrowserFrame>
  );
}

export function AccountingSiteMockup() {
  const navyColor = "#14213d";
  return (
    <MockupBrowserFrame url="silvaecontadores.com.br">
      <div className="h-full bg-white">
        <div
          className="flex items-center justify-between px-[30px] py-[16px] text-[11px]"
          style={{
            background: navyColor,
            color: "#cfd6e6",
          }}
        >
          <b className="text-[13px] tracking-[0.18em] text-white">{"SILVA & CO."}</b>
          <div className="flex gap-[18px]">
            <span>Serviços</span>
            <span>Sobre</span>
            <span>Conteúdos</span>
            <span>Contato</span>
          </div>
          <span className="rounded-[6px] bg-[#e9c46a] px-[12px] py-[6px] font-semibold text-[#14213d]">
            Fale conosco
          </span>
        </div>
        <div
          className="grid grid-cols-[1.3fr_1fr] px-[30px] pb-[22px] pt-[30px]"
          style={{
            background: navyColor,
          }}
        >
          <h3 className="text-[32px] font-semibold leading-[1.05] tracking-[-0.02em] text-white">
            Contabilidade que fala a língua do seu negócio
          </h3>
          <div className="flex flex-col justify-end gap-[10px] pl-[20px] text-[11px] text-[#aeb8cf]">
            Abertura de empresa, folha, impostos e planejamento tributário com atendimento próximo.
            <span className="w-max rounded-[6px] border border-[#3b4a6b] px-[12px] py-[7px] text-white">
              Conheça os serviços →
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[12px] px-[30px] py-[22px]">
          {["Abertura de empresas", "Planejamento tributário", "Folha de pagamento"].map((service, index) => (
            <div className="rounded-[10px] border border-[#e6e8ee] p-[14px]" key={service}>
              <div
                className="mb-[18px] h-[26px] w-[26px] rounded-[7px]"
                style={{
                  background: ["#e9c46a", "#a8dadc", "#f4a261"][index],
                }}
              />
              <b className="block text-[13px] text-[#14213d]">{service}</b>
              <span className="mt-[4px] block text-[10px] leading-[1.45] text-[#6b7280]">
                Do primeiro passo à rotina, com quem entende do assunto.
              </span>
            </div>
          ))}
        </div>
        <div className="mx-[30px] flex items-center justify-between rounded-[10px] bg-[#f6f2e7] px-[16px] py-[12px] text-[11px] text-[#14213d]">
          <span>
            <b>+ de 15 anos</b>
            {" cuidando de pequenas e médias empresas"}
          </span>
          <span className="font-semibold">Agendar reunião →</span>
        </div>
      </div>
    </MockupBrowserFrame>
  );
}
