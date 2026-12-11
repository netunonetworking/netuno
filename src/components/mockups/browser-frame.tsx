"use client";

import type { ReactNode } from "react";

export type MockupBrowserFrameProps = {
  /** Endereço exibido na barra do navegador. */
  url: string;
  children?: ReactNode;
  /** Usa a versão escura da moldura. */
  dark?: boolean;
};

/** Moldura de janela de navegador (barra com semáforo e endereço) usada pelos mockups. */
export function MockupBrowserFrame({ url, children, dark = false }: MockupBrowserFrameProps) {
  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden rounded-[14px]"
      style={{
        background: dark ? "#0f1020" : "#fff",
        boxShadow: "0 30px 60px -25px rgba(7,7,48,.45), 0 0 0 1px rgba(16,16,26,.08)",
      }}
    >
      <div
        className="flex h-[34px] shrink-0 items-center gap-[6px] px-[14px]"
        style={{
          background: dark ? "#17182b" : "#f1f0ed",
          borderBottom: "1px solid rgba(16,16,26,.06)",
        }}
      >
        <i className="h-[9px] w-[9px] rounded-full bg-[#ff5f57]" />
        <i className="h-[9px] w-[9px] rounded-full bg-[#febc2e]" />
        <i className="h-[9px] w-[9px] rounded-full bg-[#28c840]" />
        <div
          className="mx-auto flex h-[20px] w-[260px] items-center justify-center rounded-[6px] text-[10px]"
          style={{
            background: dark ? "#22233a" : "#fff",
            color: dark ? "#8a8ca8" : "#8a857d",
          }}
        >
          {url}
        </div>
        <span className="w-[39px]" />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}
