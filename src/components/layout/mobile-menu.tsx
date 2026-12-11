"use client";

import { useEffect, useState } from "react";
import { aiLogoByName } from "@/components/brand/ai-logos";
import { NetunoLogo } from "@/components/brand/netuno-logo";
import { ChevronDown, X } from "@/components/icons";
import { PrimaryButton } from "@/components/ui/buttons";
import { NamedIcon } from "@/components/ui/named-icon";
import { askAiLinks } from "@/data/ask-ai";
import { industrySectors } from "@/data/sectors";
import { solutionSummaries } from "@/data/solutions";
import { Link, useRouter, type NavigationState } from "@/lib/router";
import { siteConfig } from "@/lib/site";

/** Seções sanfonadas do menu móvel. */
export type MobileMenuAccordion = "solucoes" | "setores";

const mobileMenuAccordions: MobileMenuAccordion[] = ["solucoes", "setores"];

/** Link exibido dentro de uma seção sanfonada. */
type MobileMenuLink = {
  key: string;
  name: string;
  /** Nome de ícone aceito por `NamedIcon`. */
  icon: string;
  to: string;
  state: NavigationState | undefined;
};

function getAccordionLinks(accordion: MobileMenuAccordion): MobileMenuLink[] {
  return accordion === "solucoes"
    ? solutionSummaries.map((solution) => ({
        key: solution.slug,
        name: solution.name,
        icon: solution.icon,
        to: `/solucoes/${solution.slug}`,
        state: undefined,
      }))
    : industrySectors.map((sector) => ({
        key: sector.id,
        name: sector.name,
        icon: sector.icon,
        to: "/contato",
        state: {
          setor: sector.name,
        },
      }));
}

export type MobileMenuProps = {
  onClose: () => void;
};

export function MobileMenu({ onClose }: MobileMenuProps) {
  const { path } = useRouter();
  const [openAccordion, setOpenAccordion] = useState<MobileMenuAccordion | null>(null);
  const [initialPath] = useState(path);

  useEffect(() => {
    if (path !== initialPath) onClose();
  }, [path, initialPath, onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const navItemClassName =
    "flex w-full items-center justify-between py-4 text-[28px] font-semibold tracking-[-0.03em] text-ink";

  return (
    <div className="panel-in fixed inset-0 z-[70] overflow-y-auto bg-sand lg:hidden">
      <div className="flex h-[68px] items-center justify-between px-5 md:px-10">
        <Link to="/" onClick={onClose} aria-label="Netuno — início">
          <NetunoLogo className="h-[26px] w-auto" />
        </Link>
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={onClose}
          className="grid h-11 w-11 place-items-center rounded-[12px] border border-ink/10 bg-white"
        >
          <X className="h-5 w-5" strokeWidth={1.8} />
        </button>
      </div>
      <div className="px-5 pb-10 md:px-10">
        <div className="mt-2 rounded-[18px] bg-white p-4">
          <p className="text-[14px] font-semibold">Pergunte sobre a Netuno</p>
          <p className="text-[13px] text-ink-muted">Abra a sua IA favorita com a pergunta pronta.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {askAiLinks.map((link) => {
              const AiLogo = aiLogoByName[link.name];
              return (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-sand px-3 py-1.5 text-[13px] font-medium"
                  key={link.name}
                >
                  <AiLogo className="h-4 w-4" />
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
        <nav className="mt-4 divide-y divide-ink/8 border-y border-ink/8">
          <Link to="/projetos" className={navItemClassName}>
            Projetos
          </Link>
          <Link to="/sobre" className={navItemClassName}>
            Sobre nós
          </Link>
          {mobileMenuAccordions.map((accordion) => (
            <div className={openAccordion === accordion ? "acc-open" : ""} key={accordion}>
              <button
                type="button"
                className={navItemClassName}
                onClick={() => setOpenAccordion((current) => (current === accordion ? null : accordion))}
                aria-expanded={openAccordion === accordion}
              >
                {accordion === "solucoes" ? "Soluções" : "Setores"}
                <ChevronDown
                  className={`h-6 w-6 transition-transform duration-500 ${openAccordion === accordion ? "rotate-180" : ""}`}
                  strokeWidth={1.6}
                />
              </button>
              <div className="acc-body">
                <div>
                  <div className="grid gap-1 pb-4">
                    {accordion === "solucoes" && (
                      <Link to="/solucoes" className="rounded-[12px] px-3 py-2.5 text-[16px] font-semibold text-brand">
                        Todas as soluções
                      </Link>
                    )}
                    {getAccordionLinks(accordion).map((item) => (
                      <Link
                        to={item.to}
                        state={item.state}
                        className="flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-[16px] font-medium text-ink-soft active:bg-white"
                        key={item.key}
                      >
                        <NamedIcon name={item.icon} className="h-5 w-5 text-sand-5" />
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <Link to="/contato" className={navItemClassName}>
            Contato
          </Link>
        </nav>
        <PrimaryButton to="/contato" size="lg" className="mt-8 w-full">
          {siteConfig.cta}
        </PrimaryButton>
        <div className="mt-8 flex items-center justify-between text-[13px] text-ink-muted">
          <span>PT-BR</span>
          <span>
            {"© "}
            {siteConfig.name}
            {" "}
            {siteConfig.year}
          </span>
        </div>
      </div>
    </div>
  );
}
