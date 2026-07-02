"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems } from "@/data/home";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site";

const menuItems = [
  { href: "/quem-somos", label: "Quem somos" },
  { href: "/portfolio", label: "Portifólio" },
  { href: "/servicos", label: "Serviços" },
] as const;

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="flex w-screen max-w-full justify-center overflow-x-clip px-4 pb-4 pt-8">
        <div className="flex h-16 min-h-16 w-[calc(100vw-32px)] max-w-[328px] items-center justify-center rounded-full border border-gray-100 bg-white px-4 shadow-[0_2px_3px_rgba(0,0,0,0.16)] md:w-[calc(100vw-128px)] md:max-w-[640px] md:px-8 lg:w-[848px] lg:max-w-[848px]">
          <div className="flex h-full w-full min-w-0 items-center justify-between">
            <Logo className="shrink-0" />

            <nav
              aria-label="Navegação principal"
              className="hidden h-full flex-1 items-center justify-center gap-6 lg:flex"
            >
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium leading-[1.5] text-gray-700 transition hover:bg-gray-100 hover:text-gray-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-4">
              <div className="hidden md:block">
                <BudgetLink
                  className="h-10 w-[114px] px-[13px] py-[9px]"
                  iconSrc="/assets/figma/button-icon-white.svg"
                />
              </div>

              <button
                type="button"
                aria-label="Abrir menu"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setIsMenuOpen(true)}
                className="grid size-6 place-items-center rounded-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
              >
                <span className="md:hidden" aria-hidden="true">
                  <Image
                    src="/assets/figma/menu-list-mobile.svg"
                    alt=""
                    width={24}
                    height={24}
                    priority
                    className="size-6"
                  />
                </span>
                <span className="hidden md:block" aria-hidden="true">
                  <Image
                    src="/assets/figma/menu-list-tablet.svg"
                    alt=""
                    width={24}
                    height={24}
                    priority
                    className="size-6"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {isMenuOpen ? (
        <MobileNavigation onClose={() => setIsMenuOpen(false)} />
      ) : null}
    </>
  );
}

type MobileNavigationProps = {
  onClose: () => void;
};

function MobileNavigation({ onClose }: MobileNavigationProps) {
  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Menu principal"
      className="fixed inset-0 z-50 flex flex-col items-stretch bg-white md:items-end md:bg-black lg:hidden"
    >
      <div className="flex h-dvh w-full flex-col overflow-hidden bg-white md:w-96 md:min-w-96">
        <div className="flex max-h-16 min-h-16 w-full shrink-0 items-center justify-between bg-white p-4 md:px-6">
          <Logo className="shrink-0" />

          <button
            type="button"
            aria-label="Fechar menu"
            onClick={onClose}
            className="grid size-6 place-items-center overflow-hidden rounded-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="md:hidden" aria-hidden="true">
              <Image
                src="/assets/figma/menu-close-mobile.svg"
                alt=""
                width={24}
                height={24}
                priority
                className="size-6"
              />
            </span>
            <span className="hidden md:block" aria-hidden="true">
              <Image
                src="/assets/figma/menu-close-tablet.svg"
                alt=""
                width={24}
                height={24}
                priority
                className="size-6"
              />
            </span>
          </button>
        </div>

        <nav
          aria-label="Navegação mobile"
          className="flex w-full shrink-0 flex-col items-start bg-white px-2 py-4"
        >
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="flex h-[53px] w-full items-center rounded-lg px-3 py-4 font-body text-sm font-medium leading-[1.5] text-gray-700 transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex w-full shrink-0 flex-col items-start bg-white p-4 md:min-h-0 md:flex-1 md:px-6 md:pb-6 md:pt-4">
          <BudgetLink
            onClick={onClose}
            className="h-10 w-full px-[13px] py-[9px]"
            iconSrc="/assets/figma/button-icon-white.svg"
            tabletIconSrc="/assets/figma/button-icon-white.svg"
          />
        </div>
      </div>
    </div>
  );
}

type BudgetLinkProps = {
  className?: string;
  iconSrc: string;
  tabletIconSrc?: string;
  onClick?: () => void;
};

function BudgetLink({
  className = "",
  iconSrc,
  tabletIconSrc,
  onClick,
}: BudgetLinkProps) {
  return (
    <Link
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className={[
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-primary bg-primary text-sm font-medium leading-[1.5] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.15)] transition hover:bg-[#0f0fe8] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className,
      ].join(" ")}
    >
      {tabletIconSrc ? (
        <span className="md:hidden" aria-hidden="true">
          <Image
            src={iconSrc}
            alt=""
            width={16}
            height={16}
            priority
            className="size-4"
          />
        </span>
      ) : (
        <Image
          src={iconSrc}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          priority
          className="size-4"
        />
      )}
      {tabletIconSrc ? (
        <span className="hidden md:block" aria-hidden="true">
          <Image
            src={tabletIconSrc}
            alt=""
            width={16}
            height={16}
            priority
            className="size-4"
          />
        </span>
      ) : null}
      <span>Orçamento</span>
    </Link>
  );
}
