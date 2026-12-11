"use client";

import { useEffect, useState } from "react";
import { NetunoLogo, NetunoSymbol, NetunoWordmark } from "@/components/brand/netuno-logo";
import { ShaderBackground } from "@/components/fx/shader-background";
import { ArrowUpRight, ChevronDown, Menu } from "@/components/icons";
import { useLayout } from "@/components/layout/layout-context";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { OutlineButton, PrimaryButton, WhiteButton } from "@/components/ui/buttons";
import { NamedIcon } from "@/components/ui/named-icon";
import { industrySectors } from "@/data/sectors";
import { solutionSummaries } from "@/data/solutions";
import { useScrolledPast } from "@/lib/hooks";
import { Link, scrollToSection, useRouter, type NavigationState } from "@/lib/router";
import { siteConfig } from "@/lib/site";

/** Mega menus abertos pelos itens "Soluções" e "Setores" do cabeçalho. */
export type HeaderMenuKind = "solucoes" | "setores";

/** Item da navegação principal: um link direto ou um botão que abre um mega menu. */
export type HeaderNavItem =
  | {
      label: string;
      to: string;
    }
  | {
      label: string;
      menu: HeaderMenuKind;
    };

export const headerNavItems: HeaderNavItem[] = [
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
    menu: "solucoes",
  },
  {
    label: "Setores",
    menu: "setores",
  },
];

/** Duração e curva compartilhadas pelas transições do cabeçalho ao rolar. */
const scrollTransitionClassName = "duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]";

export function SiteHeader() {
  const isScrolled = useScrolledPast(80);
  const { path } = useRouter();
  const { sections, mobileMenu, setMobileMenu } = useLayout();
  const [openMenu, setOpenMenu] = useState<HeaderMenuKind | null>(null);
  const [activeSectionId, setActiveSectionId] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- o mega menu fecha sempre que a rota muda
    setOpenMenu(null);
  }, [path]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- o mega menu fecha quando a página rola além do topo
    if (isScrolled) setOpenMenu(null);
  }, [isScrolled]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!sections.length) return;
    const sectionElements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSectionId(entry.target.id);
        });
      },
      {
        rootMargin: "-45% 0px -50% 0px",
      },
    );
    sectionElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sections]);

  const isNavItemActive = (to: string | undefined, menu?: HeaderMenuKind) => {
    if (to) return path === to || path.startsWith(to + "/");
    return menu === "solucoes" && path.startsWith("/solucoes");
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 hidden lg:block">
        {openMenu && <div className="fade-in fixed inset-0 bg-ink/25 backdrop-blur-[2px]" onClick={() => setOpenMenu(null)} />}
        {openMenu && (
          <div className="panel-in absolute inset-x-0 top-0 rounded-b-[28px] bg-white pt-[92px] shadow-[0_40px_80px_-40px_rgba(7,7,48,.35)]">
            <HeaderMegaMenu kind={openMenu} onClose={() => setOpenMenu(null)} />
          </div>
        )}
        <div className="container-x relative flex h-[92px] items-center justify-between">
          <Link
            to="/"
            aria-label="Netuno — início"
            className={`relative z-10 flex items-center rounded-[14px] transition-all ${scrollTransitionClassName} ${isScrolled ? "bg-white/90 px-3 py-3 shadow-[0_8px_30px_-12px_rgba(7,7,48,.25)] backdrop-blur-md" : "px-0 py-3"}`}
          >
            <NetunoSymbol className="h-[25px] w-auto" />
            <span
              className={`block overflow-hidden transition-all ${scrollTransitionClassName} ${isScrolled ? "ml-0 max-w-0 opacity-0" : "ml-2.5 max-w-[130px] opacity-100"}`}
            >
              <NetunoWordmark className="h-[17px] w-auto" />
            </span>
          </Link>
          <nav
            className={`absolute left-1/2 flex -translate-x-1/2 items-center gap-1 transition-all ${scrollTransitionClassName} ${isScrolled && !openMenu ? "pointer-events-none -translate-y-2 opacity-0" : "opacity-100"}`}
            aria-label="Principal"
          >
            {headerNavItems.map((item) =>
              "to" in item ? (
                <Link
                  to={item.to}
                  className="relative rounded-full px-3.5 py-2 text-[15px] font-medium text-ink-soft transition-colors hover:text-ink"
                  key={item.label}
                >
                  {item.label}
                  {isNavItemActive(item.to) && (
                    <span className="nav-dot absolute bottom-0 left-1/2 h-1 w-1 rounded-full bg-brand" />
                  )}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpenMenu((current) => (current === item.menu ? null : item.menu))}
                  aria-expanded={openMenu === item.menu}
                  className={`relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:text-ink ${openMenu === item.menu ? "text-ink" : "text-ink-soft"}`}
                  key={item.label}
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-500 ${openMenu === item.menu ? "rotate-180" : ""}`}
                    strokeWidth={1.8}
                  />
                  {isNavItemActive(undefined, item.menu) && (
                    <span className="nav-dot absolute bottom-0 left-1/2 h-1 w-1 rounded-full bg-brand" />
                  )}
                </button>
              ),
            )}
          </nav>
          {sections.length > 0 && (
            <div
              className={`absolute left-1/2 -translate-x-1/2 rounded-full border border-ink/8 bg-sand-2/80 p-1 shadow-[0_8px_30px_-12px_rgba(7,7,48,.25)] backdrop-blur-md transition-all ${scrollTransitionClassName} ${isScrolled ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
            >
              <div className="flex items-center">
                {sections.map((section) => (
                  <button
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-500 ${activeSectionId === section.id ? "bg-white text-ink shadow-[0_1px_3px_rgba(0,0,0,.08)]" : "text-ink-muted hover:text-ink"}`}
                    key={section.id}
                  >
                    {section.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="relative z-10 flex items-center">
            <OutlineButton
              to="/contato"
              className={`transition-opacity ${scrollTransitionClassName} ${isScrolled ? "pointer-events-none opacity-0" : "opacity-100"}`}
            >
              {siteConfig.cta}
            </OutlineButton>
            <PrimaryButton
              to="/contato"
              className={`absolute right-0 top-0 transition-opacity ${scrollTransitionClassName} ${isScrolled ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              {siteConfig.cta}
            </PrimaryButton>
          </div>
        </div>
      </header>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex h-[68px] items-center justify-between px-5 transition-all duration-500 md:px-10 lg:hidden ${isScrolled ? "bg-sand/85 shadow-[0_1px_0_rgba(16,16,26,.06)] backdrop-blur-md" : ""}`}
      >
        <Link to="/" aria-label="Netuno — início">
          <NetunoLogo className="h-[26px] w-auto" />
        </Link>
        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setMobileMenu(true)}
          className="grid h-11 w-11 place-items-center rounded-[12px] border border-ink/10 bg-white"
        >
          <Menu className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </header>
      {mobileMenu && <MobileMenu onClose={() => setMobileMenu(false)} />}
    </>
  );
}

/** Item de um mega menu do cabeçalho. */
type MegaMenuItem = {
  key: string;
  title: string;
  description: string;
  /** Nome de ícone aceito por `NamedIcon`. */
  icon: string;
  to: string;
  state: NavigationState | undefined;
};

function getMegaMenuItems(kind: HeaderMenuKind): MegaMenuItem[] {
  return kind === "solucoes"
    ? solutionSummaries.map((solution) => ({
        key: solution.slug,
        title: solution.name,
        description: solution.short,
        icon: solution.icon,
        to: `/solucoes/${solution.slug}`,
        state: undefined,
      }))
    : industrySectors.map((sector) => ({
        key: sector.id,
        title: sector.name,
        description: sector.desc,
        icon: sector.icon,
        to: "/contato",
        state: {
          setor: sector.name,
        },
      }));
}

export type HeaderMegaMenuProps = {
  kind: HeaderMenuKind;
  onClose: () => void;
};

export function HeaderMegaMenu({ kind, onClose }: HeaderMegaMenuProps) {
  const items = getMegaMenuItems(kind);

  return (
    <div className="container-x grid grid-cols-[minmax(0,1fr)_400px] gap-10 pb-10 pt-2">
      <div>
        <div className="mb-4 flex items-center justify-between px-3">
          <p className="eyebrow">{kind === "solucoes" ? "O que fazemos" : "Para quem fazemos"}</p>
          {kind === "solucoes" && (
            <Link to="/solucoes" onClick={onClose} className="flex items-center gap-1 text-[14px] font-semibold text-brand">
              {"Ver todas as soluções "}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        <div className="grid grid-cols-2 gap-1">
          {items.map((item, index) => (
            <Link
              to={item.to}
              state={item.state}
              onClick={onClose}
              className="rv is-in group flex items-start gap-4 rounded-[16px] p-3 transition-colors hover:bg-sand"
              style={{
                transitionDelay: `${index * 40}ms`,
              }}
              key={item.key}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] bg-sand-2 text-ink-soft transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                <NamedIcon name={item.icon} className="h-[21px] w-[21px]" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-[16px] font-semibold text-ink">
                  {item.title}
                  <ArrowUpRight className="h-4 w-4 text-sand-4 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                </span>
                <span className="mt-0.5 line-clamp-2 block text-[14px] leading-snug text-ink-muted">
                  {item.description}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div className="relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[22px] p-8 text-white">
        <ShaderBackground variant="dark" />
        <div className="relative">
          <p className="text-[13px] font-medium text-white/70">{kind === "solucoes" ? "Comece por aqui" : "Parcerias"}</p>
          <p className="mt-2 text-[26px] font-semibold leading-[1.1] tracking-[-0.02em]">
            {kind === "solucoes" ? "Agende um diagnóstico gratuito" : "Agências, estúdios e consultorias"}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-white/75">
            {kind === "solucoes"
              ? "Em 30 minutos mostramos onde a tecnologia pode trazer mais clientes para o seu negócio."
              : "Somamos design e desenvolvimento ao seu time, com entrega white label."}
          </p>
          <WhiteButton
            to="/contato"
            state={
              kind === "setores"
                ? {
                    setor: "Agências e parceiros",
                  }
                : undefined
            }
            onClick={onClose}
            className="mt-6"
            size="sm"
          >
            {kind === "solucoes" ? "Agendar diagnóstico" : "Falar sobre parceria"}
          </WhiteButton>
        </div>
      </div>
    </div>
  );
}
