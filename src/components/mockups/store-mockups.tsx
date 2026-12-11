"use client";

import { MockupBrowserFrame } from "@/components/mockups/browser-frame";

/** Silhueta de camiseta na cor `color`, usada como foto de produto. */
export const renderShirtGlyph = (color: string) => (
  <svg viewBox="0 0 100 100" className="h-[70%] w-[70%]">
    <path d="M30 18 L42 12 Q50 20 58 12 L70 18 L86 32 L76 44 L70 40 L70 88 L30 88 L30 40 L24 44 L14 32 Z" fill={color} />
  </svg>
);

export function StoreCatalogMockup() {
  return (
    <MockupBrowserFrame url="lojamare.com.br">
      <div className="h-full bg-white px-[26px] pt-[14px]">
        <div className="flex items-center gap-[16px] text-[11px]">
          <b className="text-[16px] tracking-[-0.04em]">maré</b>
          <div className="flex h-[30px] flex-1 items-center rounded-full bg-[#f2f2f2] px-[14px] text-[#9a9a9a]">
            Buscar produtos…
          </div>
          <span>Entrar</span>
          <span className="relative">
            Sacola
            <i className="absolute -right-[12px] -top-[8px] grid h-[15px] w-[15px] place-items-center rounded-full bg-[#1d1df4] text-[9px] not-italic text-white">
              2
            </i>
          </span>
        </div>
        <div className="mt-[14px] flex gap-[8px] text-[10px]">
          {["Novidades", "Camisetas", "Camisas", "Bermudas", "Promoções"].map((category, index) => (
            <span
              className={`rounded-full px-[12px] py-[6px] ${index === 0 ? "bg-[#111] text-white" : "border border-[#e4e4e4]"}`}
              key={category}
            >
              {category}
            </span>
          ))}
        </div>
        <div className="mt-[16px] grid grid-cols-4 gap-[12px]">
          {[
            ["Camiseta Oversized", "R$ 129", "#2b2d42", "#efe9e1"],
            ["Camisa Linho", "R$ 219", "#c9a77c", "#f3ede4"],
            ["Regata Básica", "R$ 79", "#8d99ae", "#e9edf2"],
            ["Polo Piquet", "R$ 159", "#9b2226", "#f4e6e2"],
          ].map(([name, price, shirtColor, backgroundColor], index) => (
            <div key={name}>
              <div
                className="relative grid aspect-[3/4] place-items-center rounded-[10px]"
                style={{
                  background: backgroundColor,
                }}
              >
                {renderShirtGlyph(shirtColor)}
                {index === 1 && (
                  <span className="absolute left-[8px] top-[8px] rounded-full bg-white px-[8px] py-[3px] text-[9px] font-semibold">
                    -15%
                  </span>
                )}
              </div>
              <div className="mt-[8px] text-[11px] font-semibold">{name}</div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#555]">{price}</span>
                <span className="text-[10px] text-[#888]">ou 3x</span>
              </div>
              <div className="mt-[8px] rounded-[7px] bg-[#111] py-[7px] text-center text-[10px] font-semibold text-white">
                Adicionar
              </div>
            </div>
          ))}
        </div>
      </div>
    </MockupBrowserFrame>
  );
}

/** QR code ilustrativo (11 × 11 módulos pseudoaleatórios, com os três cantos de posição). */
export function PixQrCodeMockup() {
  const filledModules: boolean[] = [];
  // Gerador congruencial com semente fixa: o desenho é sempre o mesmo.
  let seed = 7;
  for (let index = 0; index < 121; index++) {
    seed = (seed * 9301 + 49297) % 233280;
    filledModules.push(seed / 233280 > 0.52);
  }
  const isFinderPattern = (row: number, column: number) =>
    (row < 3 && column < 3) || (row < 3 && column > 7) || (row > 7 && column < 3);
  return (
    <div className="grid h-[110px] w-[110px] grid-cols-[repeat(11,1fr)] gap-[1px] rounded-[8px] bg-white p-[8px]">
      {filledModules.map((isFilled, index) => {
        const row = Math.floor(index / 11);
        const column = index % 11;
        return (
          <i
            className="rounded-[1px]"
            style={{
              background: isFinderPattern(row, column) || isFilled ? "#111" : "transparent",
            }}
            key={index}
          />
        );
      })}
    </div>
  );
}

export function StoreCheckoutMockup() {
  return (
    <MockupBrowserFrame url="lojamare.com.br/checkout">
      <div className="grid h-full grid-cols-[1.35fr_1fr] bg-[#fafafa]">
        <div className="px-[26px] pt-[18px]">
          <div className="flex gap-[16px] text-[10px] text-[#999]">
            <span className="font-semibold text-[#111]">1 Entrega</span>
            <span className="font-semibold text-[#111]">2 Pagamento</span>
            <span>3 Confirmação</span>
          </div>
          <div className="mt-[14px] text-[13px] font-semibold">Como você quer pagar?</div>
          <div className="mt-[10px] grid grid-cols-3 gap-[8px] text-[11px]">
            {["Pix", "Cartão", "Boleto"].map((paymentMethod, index) => (
              <div
                className={`rounded-[9px] border px-[10px] py-[10px] ${index === 0 ? "border-[#1d1df4] bg-[#eef0ff] font-semibold text-[#1d1df4]" : "border-[#e5e5e5] bg-white"}`}
                key={paymentMethod}
              >
                {paymentMethod}
                {index === 0 && <span className="block text-[9px] font-normal">aprovação na hora</span>}
              </div>
            ))}
          </div>
          <div className="mt-[14px] flex items-center gap-[16px] rounded-[12px] border border-[#e5e5e5] bg-white p-[14px]">
            <PixQrCodeMockup />
            <div className="text-[11px] leading-[1.5] text-[#555]">
              <b className="block text-[13px] text-[#111]">Escaneie para pagar</b>O pedido é confirmado assim que o Pix
              cai.
              <div className="mt-[10px] w-max rounded-[7px] bg-[#111] px-[12px] py-[7px] text-[10px] font-semibold text-white">
                Copiar código Pix
              </div>
            </div>
          </div>
        </div>
        <div className="border-l border-[#ececec] bg-white px-[22px] pt-[18px] text-[11px]">
          <div className="text-[13px] font-semibold">Resumo</div>
          {[
            ["Camisa Linho · M", "R$ 186,15"],
            ["Camiseta Oversized · G", "R$ 129,00"],
          ].map(([item, price]) => (
            <div className="mt-[12px] flex items-center gap-[10px]" key={item}>
              <div className="h-[38px] w-[32px] rounded-[6px] bg-[#f3ede4]" />
              <span className="flex-1">{item}</span>
              <b>{price}</b>
            </div>
          ))}
          <div className="mt-[16px] space-y-[6px] border-t border-dashed border-[#e2e2e2] pt-[12px] text-[#666]">
            <div className="flex justify-between">
              <span>Frete · CEP 80010-000</span>
              <span className="text-[#1ba573]">Grátis</span>
            </div>
            <div className="flex justify-between">
              <span>Desconto Pix</span>
              <span>− R$ 15,76</span>
            </div>
          </div>
          <div className="mt-[12px] flex justify-between text-[15px] font-semibold">
            <span>Total</span>
            <span>R$ 299,39</span>
          </div>
        </div>
      </div>
    </MockupBrowserFrame>
  );
}
