"use client";

import {
  ChatGptLogo,
  ClaudeLogo,
  GeminiLogo,
  GrokLogo,
  PerplexityLogo,
  type IconType,
} from "@/components/brand/ai-logos";
import { NetunoLogo } from "@/components/brand/netuno-logo";
import { InstagramLogo, YouTubeLogo } from "@/components/brand/social-logos";
import { NetunoParticleMark } from "@/components/fx/netuno-particle-mark";
import { ShaderBackground } from "@/components/fx/shader-background";
import { Mail, MapPin, MessageCircle } from "@/components/icons";
import { Reveal, RevealDivider } from "@/components/ui/reveal";
import { RevealLines } from "@/components/ui/text-reveal";
import { askAiLinks } from "@/data/ask-ai";
import { projects } from "@/data/projects";
import { solutionSummaries } from "@/data/solutions";
import { Link } from "@/lib/router";
import { companyAddress, siteConfig } from "@/lib/site";

/** Link de uma coluna do rodapé. */
export type FooterLink = {
  label: string;
  to: string;
};

export type FooterLinkColumnProps = {
  title: string;
  links: FooterLink[];
};

export function FooterLinkColumn({ title, links }: FooterLinkColumnProps) {
  return (
    <div>
      <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-sand-5">{title}</p>
      <ul className="grid gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="text-[15px] text-ink-muted transition-colors hover:text-brand">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Logo de cada assistente de IA, pelo nome usado em `askAiLinks`. */
export const footerAiBrandIcons: Record<string, IconType> = {
  ChatGPT: ChatGptLogo,
  Claude: ClaudeLogo,
  Gemini: GeminiLogo,
  Perplexity: PerplexityLogo,
  Grok: GrokLogo,
};

/** Atalhos que abrem cada IA com uma pergunta pronta sobre a Netuno. */
function FooterAskAiLinks() {
  return askAiLinks.map((link) => {
    const AiLogo = footerAiBrandIcons[link.name];
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Perguntar ao ${link.name}`}
        title={link.name}
        className="grid h-10 w-10 place-items-center rounded-full text-ink-muted transition-all duration-500 hover:-translate-y-0.5 hover:bg-white hover:text-ink"
        key={link.name}
      >
        <AiLogo className="h-[21px] w-[21px]" />
      </a>
    );
  });
}

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden pb-[96px] md:pb-0">
      <ShaderBackground variant="light" angle={-28} className="opacity-90" speed={0.8} />
      <div className="container-x relative pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.3fr_1.2fr] lg:gap-10">
          <div>
            <Link to="/" aria-label="Netuno — início">
              <NetunoLogo className="h-[30px] w-auto" />
            </Link>
            <p className="mt-5 max-w-[260px] text-[15px] leading-relaxed text-ink-muted">
              Sites, sistemas e IA para negócios que querem crescer.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                {
                  href: siteConfig.socials.instagram,
                  label: "Instagram",
                  Icon: InstagramLogo,
                },
                {
                  href: siteConfig.socials.youtube,
                  label: "YouTube",
                  Icon: YouTubeLogo,
                },
              ].map(({ href, label, Icon }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-12 w-12 place-items-center rounded-[12px] bg-white text-ink shadow-[0_1px_2px_rgba(16,16,26,.04)] transition-all duration-500 hover:-translate-y-0.5 hover:text-brand hover:shadow-[0_12px_24px_-14px_rgba(7,7,48,.4)]"
                  key={label}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
          <FooterLinkColumn
            title="Menu"
            links={[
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
                to: "/solucoes",
              },
              {
                label: "Contato",
                to: "/contato",
              },
            ]}
          />
          <FooterLinkColumn
            title="Soluções"
            links={solutionSummaries.map((solution) => ({
              label: solution.name,
              to: `/solucoes/${solution.slug}`,
            }))}
          />
          <FooterLinkColumn
            title="Projetos"
            links={[
              ...projects.slice(0, 4).map((project) => ({
                label: project.client.replace(" (exemplo)", ""),
                to: `/projetos/${project.slug}`,
              })),
              {
                label: "Ver todos",
                to: "/projetos",
              },
            ]}
          />
          <div>
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-sand-5">Contato</p>
            <ul className="grid gap-3 text-[15px] text-ink-muted">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.7} />
                <a href={companyAddress.map} target="_blank" rel="noreferrer" className="hover:text-brand">
                  {siteConfig.company.district}
                  {", "}
                  {siteConfig.company.city}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.7} />
                <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-brand">
                  WhatsApp
                </a>
              </li>
              {siteConfig.email && (
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.7} />
                  <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-brand">
                    {siteConfig.email}
                  </a>
                </li>
              )}
              <li>
                <Link to="/contato" className="font-semibold text-brand">
                  Agendar uma conversa →
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="hidden md:block">
          <RevealDivider className="mt-16">
            <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2 rounded-full border border-ink/8 bg-white/50 px-5 py-2.5 backdrop-blur md:px-8 md:py-3">
              <span className="mr-3 text-[14px] text-ink-soft md:text-[15px]">Pergunte sobre a Netuno:</span>
              <FooterAskAiLinks />
            </div>
          </RevealDivider>
        </div>
        {/* No celular, a pílula entre as linhas ficava espremida e centralizada; aqui ela segue o alinhamento das colunas. */}
        <div className="mt-12 rounded-[20px] border border-ink/8 bg-white/50 p-4 backdrop-blur md:hidden">
          <span className="block text-[14px] text-ink-soft">Pergunte sobre a Netuno:</span>
          <div className="-ml-2.5 mt-1 flex items-center gap-1">
            <FooterAskAiLinks />
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 text-[13px] text-ink-muted md:flex-row md:items-center md:justify-between">
          <span className="leading-relaxed">
            {"© "}
            {siteConfig.year}
            {" "}
            {siteConfig.company.tradeName}. Todos os direitos reservados.
            <span className="block md:inline">
              <span className="hidden md:inline">{" · "}</span>
              {"CNPJ "}
              {siteConfig.company.cnpj}
            </span>
          </span>
          <div className="flex gap-5">
            <Link to="/privacidade" className="hover:text-brand">
              Política de Privacidade
            </Link>
            <Link to="/cookies" className="hover:text-brand">
              Política de Cookies
            </Link>
          </div>
        </div>
        <div className="relative mt-20 md:mt-28">
          <div className="text-center">
            <RevealLines
              as="p"
              className="text-[clamp(32px,3.6vw,48px)] font-semibold leading-[1.05] tracking-[-0.03em]"
              lines={[
                <span className="serif-accent text-[1.12em] font-normal" key="first-line">
                  Leve o seu negócio
                </span>,
                <span className="text-gradient" key="second-line">
                  para outra órbita.
                </span>,
              ]}
            />
          </div>
          <Reveal variant="fade" delay={200}>
            <NetunoParticleMark className="-mt-6 h-[300px] md:h-[440px] lg:h-[500px]" scale={0.5} />
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
