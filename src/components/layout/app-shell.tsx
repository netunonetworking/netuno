"use client";

import type { ReactNode } from "react";
import { AssistantCommandPalette } from "@/components/layout/command-palette";
import { BackToTopButton } from "@/components/layout/back-to-top-button";
import { FloatingAssistantPrompt } from "@/components/layout/assistant-prompt";
import { LayoutProvider } from "@/components/layout/layout-context";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { RouterProvider, useRouter } from "@/lib/router";

function Shell({ children }: { children: ReactNode }) {
  const { path } = useRouter();
  return (
    <>
      <SiteHeader />
      <main key={path}>{children}</main>
      <SiteFooter />
      <FloatingAssistantPrompt />
      <BackToTopButton />
      <AssistantCommandPalette />
    </>
  );
}

/** Estrutura comum a todas as páginas, como no app do design. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <RouterProvider>
      <LayoutProvider>
        <Shell>{children}</Shell>
      </LayoutProvider>
    </RouterProvider>
  );
}
