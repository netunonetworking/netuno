"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ShaderBackground } from "@/components/fx/shader-background";
import {
  ArrowUpRight,
  ChartColumn,
  Clock,
  Cookie,
  HardDrive,
  Megaphone,
  Puzzle,
  ShieldCheck,
  SlidersHorizontal,
  type IconComponent,
} from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import { RevealLines } from "@/components/ui/text-reveal";
import { Link, scrollToSection } from "@/lib/router";
import { companyAddress, siteConfig } from "@/lib/site";

/** Item do índice lateral ("Nesta página"); `id` é o id da seção. */
export type CookiesTocEntry = {
  id: string;
  label: string;
};

export const cookiesPageToc: CookiesTocEntry[] = [
  {
    id: "o-que-sao",
    label: "O que são cookies",
  },
  {
    id: "para-que",
    label: "Para que usamos",
  },
  {
    id: "tipos",
    label: "Tipos de cookies",
  },
  {
    id: "duracao",
    label: "Quanto tempo duram",
  },
  {
    id: "gerenciar",
    label: "Como gerenciar",
  },
  {
    id: "contato",
    label: "Dúvidas",
  },
];

/** Categoria de cookie exibida em "Tipos de cookies que usamos". */
export type CookieCategory = {
  icon: IconComponent;
  title: string;
  tag: string;
  /** Essenciais: sempre ativos (etiqueta em destaque). */
  alwaysActive?: boolean;
  description: string;
};

export const cookiesPageCategories: CookieCategory[] = [
  {
    icon: ShieldCheck,
    title: "Essenciais",
    tag: "Sempre ativos",
    alwaysActive: true,
    description: "Mantêm o site funcionando e seguro: navegação entre páginas, envio do formulário de contato e proteção contra acessos indevidos. Sem eles, o site não funciona direito.",
  },
  {
    icon: ChartColumn,
    title: "Desempenho e análise",
    tag: "Opcionais",
    description: "Mostram, de forma agregada, quais páginas são mais visitadas, de onde vem o acesso e onde as pessoas encontram dificuldade. É assim que decidimos o que melhorar.",
  },
  {
    icon: SlidersHorizontal,
    title: "Funcionalidade",
    tag: "Opcionais",
    description: "Lembram escolhas que você já fez, como preferências de exibição, para que você não precise repetir tudo a cada visita.",
  },
  {
    icon: Puzzle,
    title: "De terceiros",
    tag: "Opcionais",
    description: "Colocados por serviços externos que usamos no site, como ferramentas de métricas, vídeos incorporados e o atendimento pelo WhatsApp. Cada serviço segue a sua própria política.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    tag: "Opcionais",
    description: "Ajudam a medir o resultado das nossas campanhas e a mostrar anúncios mais relevantes, evitando que o mesmo anúncio apareça para você várias vezes.",
  },
];

/** Caminho, em cada navegador, até as configurações de cookies. */
export type CookiesBrowserGuide = {
  name: string;
  path: string;
};

export const cookiesBrowserGuides: CookiesBrowserGuide[] = [
  {
    name: "Google Chrome",
    path: "Configurações › Privacidade e segurança › Cookies de terceiros",
  },
  {
    name: "Safari",
    path: "Ajustes › Privacidade › Gerenciar dados de sites",
  },
  {
    name: "Mozilla Firefox",
    path: "Configurações › Privacidade e segurança › Cookies e dados de sites",
  },
  {
    name: "Microsoft Edge",
    path: "Configurações › Cookies e permissões de site",
  },
];

export type CookiesPolicySectionProps = {
  id: string;
  /** Número da seção, exibido com dois dígitos (01, 02…). */
  number: number;
  title: string;
  children: ReactNode;
};

export function CookiesPolicySection({ id, number, title, children }: CookiesPolicySectionProps) {
  return (
    <section id={id} className="scroll-mt-32 border-t border-ink/10 pt-12 first:border-t-0 first:pt-0">
      <Reveal>
        <p className="eyebrow">{String(number).padStart(2, "0")}</p>
        <h2 className="mt-3 text-[clamp(26px,2.6vw,34px)] font-semibold leading-[1.1] tracking-[-0.03em]">{title}</h2>
      </Reveal>
      <div className="mt-6 grid gap-5 text-[17px] leading-relaxed text-ink-muted">{children}</div>
    </section>
  );
}

export function CookiesPage() {
  const [activeSectionId, setActiveSectionId] = useState(cookiesPageToc[0].id);

  // Destaca no índice a seção que está na faixa central da tela.
  useEffect(() => {
    const sectionElements = cookiesPageToc
      .map((entry) => document.getElementById(entry.id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visibleEntries[0]) setActiveSectionId(visibleEntries[0].target.id);
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      },
    );
    sectionElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const contactLink = siteConfig.email ? (
    <a href={`mailto:${siteConfig.email}`} className="font-semibold text-brand hover:underline">
      {siteConfig.email}
    </a>
  ) : (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="font-semibold text-brand hover:underline"
    >
      WhatsApp
    </a>
  );

  return (
    <>
      <section className="relative isolate overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
        <ShaderBackground variant="light" intro />
        <div className="container-x relative text-center">
          <span className="surge mx-auto grid h-14 w-14 place-items-center rounded-[16px] bg-white text-brand shadow-[0_20px_40px_-25px_rgba(7,7,48,.45)]">
            <Cookie className="h-6 w-6" strokeWidth={1.6} />
          </span>
          <p
            className="surge eyebrow mt-7"
            style={{
              animationDelay: ".1s",
            }}
          >
            Transparência
          </p>
          <RevealLines
            as="h1"
            immediate
            delay={200}
            className="h1-display mt-5"
            lines={[
              "Política de",
              <span className="text-gradient" key="highlight">
                Cookies
              </span>,
            ]}
          />
          <p
            className="surge mx-auto mt-7 max-w-[620px] text-[18px] leading-relaxed text-ink-muted"
            style={{
              animationDelay: ".65s",
            }}
          >
            {"O que são os cookies, quais usamos no site da "}
            {siteConfig.name}
            {" e como você controla cada um deles."}
          </p>
          <p
            className="surge mt-5 text-[14px] text-ink-muted"
            style={{
              animationDelay: ".8s",
            }}
          >
            Última atualização: dezembro de 2026
          </p>
        </div>
      </section>
      <section className="container-x pb-28 pt-6 md:pt-10">
        <div className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20">
          <aside className="hidden lg:block">
            <nav className="sticky top-32 grid gap-1" aria-label="Nesta página">
              <p className="eyebrow mb-3">Nesta página</p>
              {cookiesPageToc.map((entry) => {
                const isActive = activeSectionId === entry.id;
                return (
                  <button
                    type="button"
                    onClick={() => scrollToSection(entry.id)}
                    className={`relative rounded-[10px] py-2 pl-4 text-left text-[15px] transition-colors ${isActive ? "font-semibold text-ink" : "text-ink-muted hover:text-ink"}`}
                    key={entry.id}
                  >
                    <span
                      className={`absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full transition-colors ${isActive ? "bg-brand" : "bg-ink/10"}`}
                    />
                    {entry.label}
                  </button>
                );
              })}
            </nav>
          </aside>
          <div className="grid max-w-[820px] gap-14">
            <CookiesPolicySection id="o-que-sao" number={1} title="O que são cookies">
              <p>
                Cookies são pequenos arquivos de texto que um site guarda no seu navegador quando você o visita. Eles
                permitem que o site reconheça o seu aparelho em uma próxima visita e se lembre de algumas informações,
                como as páginas que você abriu.
              </p>
              <p>
                Na maioria dos casos, os cookies não identificam você pessoalmente: eles identificam o navegador. Você
                pode recusá-los ou apagá-los quando quiser, mas algumas partes do site podem deixar de funcionar como
                deveriam.
              </p>
            </CookiesPolicySection>
            <CookiesPolicySection id="para-que" number={2} title="Para que usamos">
              <p>Usamos cookies para três coisas principais:</p>
              <ul className="grid gap-3">
                {[
                  "Fazer o site funcionar com segurança e rapidez, do carregamento das páginas ao envio do formulário.",
                  "Entender como o site é usado, quais conteúdos ajudam mais e onde vale a pena melhorar.",
                  "Medir o resultado das nossas campanhas, para investir no que realmente traz contatos.",
                ].map((purpose) => (
                  <li className="flex gap-3" key={purpose}>
                    <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{purpose}</span>
                  </li>
                ))}
              </ul>
              <p>
                Não vendemos as informações coletadas por cookies e não as usamos para identificar você sem o seu
                consentimento.
              </p>
            </CookiesPolicySection>
            <CookiesPolicySection id="tipos" number={3} title="Tipos de cookies que usamos">
              <p>
                Cada cookie tem uma função. Os essenciais ficam sempre ativos; os demais só são usados com o seu
                consentimento.
              </p>
              <div className="mt-2 grid gap-4 sm:grid-cols-2">
                {cookiesPageCategories.map((category, index) => (
                  <Reveal
                    delay={(index % 2) * 90}
                    className={index === cookiesPageCategories.length - 1 ? "sm:col-span-2" : ""}
                    key={category.title}
                  >
                    <div className="group h-full rounded-[20px] bg-white p-6 transition-shadow duration-700 hover:shadow-[0_30px_60px_-38px_rgba(7,7,48,.4)]">
                      <div className="flex items-center justify-between gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-sand-2 text-ink-soft transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                          <category.icon className="h-5 w-5" strokeWidth={1.6} />
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-[12px] font-semibold ${category.alwaysActive ? "bg-brand/10 text-brand" : "bg-sand-2 text-ink-muted"}`}
                        >
                          {category.tag}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.02em] text-ink">{category.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{category.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </CookiesPolicySection>
            <CookiesPolicySection id="duracao" number={4} title="Quanto tempo duram">
              <p>Além da função, os cookies também se diferenciam pelo tempo que ficam no seu navegador:</p>
              <div className="mt-2 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Clock,
                    title: "De sessão",
                    description: "Existem só enquanto você navega. Quando você fecha o navegador, eles são apagados.",
                  },
                  {
                    icon: HardDrive,
                    title: "Persistentes",
                    description: "Ficam guardados por um período definido, para reconhecer o seu navegador nas próximas visitas, até expirarem ou serem apagados por você.",
                  },
                ].map((duration, index) => (
                  <Reveal delay={index * 90} key={duration.title}>
                    <div className="h-full rounded-[20px] border border-ink/10 p-6">
                      <duration.icon className="h-5 w-5 text-brand" strokeWidth={1.6} />
                      <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.02em] text-ink">{duration.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{duration.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </CookiesPolicySection>
            <CookiesPolicySection id="gerenciar" number={5} title="Como gerenciar ou desativar">
              <p>
                Você pode bloquear, permitir ou apagar cookies a qualquer momento nas configurações do seu navegador. O
                caminho muda um pouco de um para outro, mas costuma ser este:
              </p>
              <div className="mt-2 overflow-hidden rounded-[20px] bg-white">
                {cookiesBrowserGuides.map((guide, index) => (
                  <div
                    className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${index ? "border-t border-ink/8" : ""}`}
                    key={guide.name}
                  >
                    <span className="text-[15px] font-semibold text-ink">{guide.name}</span>
                    <span className="text-[14px] text-ink-muted sm:text-right">{guide.path}</span>
                  </div>
                ))}
              </div>
              <p>
                Se você desativar os cookies essenciais, partes do site, como o formulário de contato, podem não
                funcionar corretamente.
              </p>
            </CookiesPolicySection>
            <CookiesPolicySection id="contato" number={6} title="Dúvidas">
              <p>
                Esta política pode ser atualizada quando mudarmos as ferramentas do site; a data no topo da página
                mostra a versão em vigor. Para saber como tratamos os seus dados pessoais, leia também a nossa{" "}
                <Link to="/privacidade" className="font-semibold text-brand hover:underline">
                  Política de Privacidade
                </Link>
                .
              </p>
              <p>
                {"Se tiver qualquer dúvida sobre cookies ou sobre os seus dados, fale com a gente pelo "}
                {contactLink}.
              </p>
              <div className="rounded-[20px] border border-ink/10 p-6 text-[15px] leading-relaxed">
                <p className="font-semibold text-ink">{siteConfig.company.tradeName}</p>
                <p className="mt-1">
                  {"CNPJ "}
                  {siteConfig.company.cnpj}
                </p>
                <p className="mt-1">{companyAddress.full}</p>
              </div>
              <Reveal className="mt-4">
                <div className="flex flex-col gap-5 rounded-[24px] bg-ink p-7 text-white sm:flex-row sm:items-center sm:justify-between md:p-9">
                  <div>
                    <p className="text-[21px] font-semibold tracking-[-0.02em]">Ficou com alguma dúvida?</p>
                    <p className="mt-1 text-[15px] text-white/60">
                      Um especialista da Netuno responde você pessoalmente.
                    </p>
                  </div>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[12px] bg-white px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
                  >
                    {"Chamar no WhatsApp "}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </CookiesPolicySection>
          </div>
        </div>
      </section>
    </>
  );
}
