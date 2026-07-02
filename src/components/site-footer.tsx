import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  const footerLinks = [
    { href: "/quem-somos", label: "Quem somos" },
    { href: "/servicos", label: "Serviços" },
    { href: "/portfolio", label: "Portifólio" },
    { href: siteConfig.whatsappUrl, label: "Contato" },
    { href: "/termos-de-uso", label: "Termos de uso" },
  ] as const;
  const socialLinks = [
    {
      href: siteConfig.instagramUrl,
      label: "Instagram da Netuno",
      icon: "/assets/figma/instagram-logo.svg",
    },
    siteConfig.tiktokUrl
      ? {
          href: siteConfig.tiktokUrl,
          label: "TikTok da Netuno",
          icon: "/assets/figma/tiktok-logo.svg",
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);
  const isExternalHref = (href: string) => href.startsWith("http");

  return (
    <footer className="w-full bg-footer px-4 py-12 text-white md:p-16 lg:px-16 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">
        <div className="grid w-full gap-0 border-b border-white/10 pb-10 lg:grid-cols-[416px_1fr]">
          <div className="flex flex-col items-start gap-6 pb-8 lg:pb-0">
            <Logo variant="white" />
            <p className="max-w-[416px] text-[30px] font-normal leading-[1.1] md:max-w-none md:text-[32px] lg:max-w-[416px]">
              SEU PRODUTO CRIADO EM POUCO TEMPO
            </p>
          </div>

          <div className="grid gap-0 lg:grid-cols-[1fr_80px]">
            <nav
              aria-label="Links do rodapé"
              className="grid gap-4 border-white/10 pb-8 md:grid-cols-2 lg:border-x lg:px-8 lg:pb-0"
            >
              <div className="flex flex-col items-start gap-6">
                {footerLinks.slice(0, 3).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={isExternalHref(item.href) ? "_blank" : undefined}
                    rel={isExternalHref(item.href) ? "noreferrer" : undefined}
                    className="text-2xl font-medium leading-[1.5] text-white transition hover:text-white/70"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col items-start gap-6">
                {footerLinks.slice(3).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    target={isExternalHref(item.href) ? "_blank" : undefined}
                    rel={isExternalHref(item.href) ? "noreferrer" : undefined}
                    className="text-2xl font-medium leading-[1.5] text-white transition hover:text-white/70"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="flex gap-4 md:gap-6 lg:flex-col lg:items-end">
              {socialLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="block size-12"
                >
                  <Image
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    width={48}
                    height={48}
                    className="size-full"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full pt-10">
          <p className="text-xs font-medium leading-[1.5] text-white md:text-sm">
            Copyright © 2026 Netuno Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
