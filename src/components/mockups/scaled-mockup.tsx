"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AutomationFlowMockup, WhatsAppChatMockup } from "@/components/mockups/automation-mockups";
import {
  ClinicAgendaMockup,
  FinanceDashboardMockup,
  KanbanBoardMockup,
  OrdersDashboardMockup,
} from "@/components/mockups/dashboard-mockups";
import { StoreCatalogMockup, StoreCheckoutMockup } from "@/components/mockups/store-mockups";
import { AccountingSiteMockup, ClinicLandingMockup } from "@/components/mockups/website-mockups";
import type { MockupKind } from "@/data/projects";

/** Largura (px) em que os mockups são desenhados antes de serem escalados. */
export const mockupDesignWidth = 760;

/** Altura (px) em que os mockups são desenhados antes de serem escalados. */
export const mockupDesignHeight = 480;

export type ScaledMockupCanvasProps = {
  /** Largura de desenho do conteúdo, em px. */
  w?: number;
  /** Altura de desenho do conteúdo, em px. */
  h?: number;
  children?: ReactNode;
  className?: string;
};

/**
 * Desenha o conteúdo no tamanho fixo `w` × `h` e o escala para ocupar a largura do contêiner,
 * mantendo a proporção. Fica invisível até a primeira medição.
 */
export function ScaledMockupCanvas({
  w: designWidth = mockupDesignWidth,
  h: designHeight = mockupDesignHeight,
  children,
  className = "",
}: ScaledMockupCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(() => setScale(container.clientWidth / designWidth));
    observer.observe(container);
    return () => observer.disconnect();
  }, [designWidth]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{
        aspectRatio: `${designWidth} / ${designHeight}`,
      }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: designWidth,
          height: designHeight,
          transform: `scale(${scale || 1})`,
          opacity: scale ? 1 : 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export type MockupByKindProps = {
  kind: MockupKind;
};

/** Mockup ilustrado correspondente a cada `MockupKind`. */
export function MockupByKind({ kind }: MockupByKindProps) {
  switch (kind) {
    case "landing":
      return <ClinicLandingMockup />;
    case "site":
      return <AccountingSiteMockup />;
    case "store":
      return <StoreCatalogMockup />;
    case "checkout":
      return <StoreCheckoutMockup />;
    case "orders":
      return <OrdersDashboardMockup />;
    case "dashboard":
      return <FinanceDashboardMockup />;
    case "agenda":
      return <ClinicAgendaMockup />;
    case "kanban":
      return <KanbanBoardMockup />;
    case "crm":
      return <KanbanBoardMockup crm />;
    case "chat":
      return <WhatsAppChatMockup />;
    case "flow":
      return <AutomationFlowMockup />;
  }
}

export type ScaledMockupProps = {
  kind: MockupKind;
  className?: string;
};

/** `MockupByKind` dentro de um `ScaledMockupCanvas` no tamanho padrão. */
export function ScaledMockup({ kind, className = "" }: ScaledMockupProps) {
  return (
    <ScaledMockupCanvas className={className}>
      <MockupByKind kind={kind} />
    </ScaledMockupCanvas>
  );
}
