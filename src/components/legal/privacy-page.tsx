"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Link } from "@/lib/router";
import { companyAddress, siteConfig, type CompanyInfo } from "@/lib/site";

export const privacyControllerCompany: CompanyInfo = siteConfig.company;

/** Canal de contato do titular: e-mail, quando houver; senão WhatsApp. */
export const privacyContactLink: ReactNode = siteConfig.email ? (
  <>
    pelo e-mail{" "}
    <a href={`mailto:${siteConfig.email}`} className="font-semibold text-brand hover:underline">
      {siteConfig.email}
    </a>
  </>
) : (
  <>
    pelo{" "}
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="font-semibold text-brand hover:underline"
    >
      WhatsApp
    </a>
  </>
);

/** Seção numerada da Política de Privacidade. */
export type PrivacyPolicySection = {
  title: string;
  content: ReactNode;
};

export const privacyPolicySections: PrivacyPolicySection[] = [
  {
    title: "Quem é responsável pelos seus dados",
    content: (
      <>
        {"O controlador dos dados tratados neste site é a "}
        {privacyControllerCompany.tradeName}
        {", inscrita no CNPJ "}
        {privacyControllerCompany.cnpj}
        {", com sede na "}
        {companyAddress.full}.
      </>
    ),
  },
  {
    title: "Quais dados coletamos",
    content:
      "Coletamos os dados que você informa nos formulários (nome, e-mail, empresa, cargo, telefone e a descrição do seu desafio) e dados de navegação, como páginas visitadas e origem do acesso, por meio de cookies de análise.",
  },
  {
    title: "Para que usamos",
    content:
      "Usamos os dados para responder ao seu contato, agendar conversas, enviar propostas e melhorar o site. Não vendemos nem compartilhamos os seus dados com terceiros para fins de marketing.",
  },
  {
    title: "Cookies",
    content: (
      <>
        Usamos cookies essenciais para o funcionamento do site e, com o seu consentimento, cookies de análise e de
        marketing. Os detalhes estão na nossa{" "}
        <Link to="/cookies" className="font-semibold text-brand hover:underline">
          Política de Cookies
        </Link>
        .
      </>
    ),
  },
  {
    title: "Armazenamento e segurança",
    content:
      "Os dados ficam em provedores com padrões de segurança reconhecidos, apenas pelo tempo necessário para as finalidades descritas ou para cumprir obrigações legais.",
  },
  {
    title: "Seus direitos (LGPD)",
    content: (
      <>
        {"Você pode pedir acesso, correção, portabilidade ou exclusão dos seus dados, e revogar o consentimento, falando com a gente "}
        {privacyContactLink}.
      </>
    ),
  },
];

export function PrivacyPage() {
  return (
    <section className="container-x pb-28 pt-36 md:pt-44">
      <div className="mx-auto max-w-[760px]">
        <div className="text-center">
          <h1 className="h2-display">Política de Privacidade</h1>
          <p className="mt-4 text-[14px] text-ink-muted">Última atualização: dezembro de 2026</p>
        </div>
        <div className="mt-14 grid gap-10">
          {privacyPolicySections.map((section, index) => (
            <Reveal key={section.title}>
              <h2 className="text-[21px] font-semibold tracking-[-0.02em]">
                {index + 1}
                {". "}
                {section.title}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-muted">{section.content}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
