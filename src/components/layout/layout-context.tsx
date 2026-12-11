"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

/** Seção da página exibida na navegação rápida do cabeçalho. */
export type PageSection = {
  id: string;
  label: string;
};

export type LayoutContextValue = {
  sections: PageSection[];
  setSections: Dispatch<SetStateAction<PageSection[]>>;
  paletteOpen: boolean;
  paletteQuery: string;
  openPalette: (query?: string) => void;
  closePalette: () => void;
  mobileMenu: boolean;
  setMobileMenu: Dispatch<SetStateAction<boolean>>;
};

export const LayoutContext = createContext<LayoutContextValue | null>(null);

export type LayoutProviderProps = {
  children: ReactNode;
};

export function LayoutProvider({ children }: LayoutProviderProps) {
  const [sections, setSections] = useState<PageSection[]>([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const openPalette = useCallback((query = "") => {
    setPaletteQuery(query);
    setPaletteOpen(true);
  }, []);

  const closePalette = useCallback(() => setPaletteOpen(false), []);

  const value = useMemo(
    () => ({
      sections,
      setSections,
      paletteOpen,
      paletteQuery,
      openPalette,
      closePalette,
      mobileMenu,
      setMobileMenu,
    }),
    [sections, paletteOpen, paletteQuery, openPalette, closePalette, mobileMenu],
  );

  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
}

export function useLayout(): LayoutContextValue {
  const context = useContext(LayoutContext);
  if (!context) throw new Error("useLayout fora do LayoutProvider");
  return context;
}

/** Registra as seções da página atual enquanto ela estiver montada. */
export function useRegisterSections(sections: PageSection[]) {
  const { setSections } = useLayout();
  const sectionsKey = sections.map((section) => section.id).join("|");

  useEffect(() => {
    setSections(sections);
    return () => setSections([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a lista chega recriada a cada render; só registra de novo quando os ids mudam
  }, [sectionsKey]);
}
