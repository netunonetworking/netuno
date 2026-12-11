"use client";

import { useRef, useState, type ReactNode, type SubmitEvent } from "react";
import { ContactSelect } from "@/components/contact/contact-select";
import { ShaderBackground } from "@/components/fx/shader-background";
import { Check, LoaderCircle, Mail, MapPin, MessageCircle } from "@/components/icons";
import { PrimaryButton } from "@/components/ui/buttons";
import { NamedIcon } from "@/components/ui/named-icon";
import { Reveal } from "@/components/ui/reveal";
import { RevealLines } from "@/components/ui/text-reveal";
import { industrySectors } from "@/data/sectors";
import { solutionSummaries } from "@/data/solutions";
import { submitLead, type LeadSubmissionResult } from "@/lib/leads";
import { useRouter } from "@/lib/router";
import { companyAddress, siteConfig } from "@/lib/site";

export const contactCompanySizeOptions: string[] = ["Só eu", "2 a 10 pessoas", "11 a 50 pessoas", "Mais de 50 pessoas"];

export const contactRoleOptions: string[] = [
  "Sócio(a) ou dono(a)",
  "Diretor(a)",
  "Gerente ou coordenador(a)",
  "Marketing ou vendas",
  "Profissional autônomo(a)",
  "Outro",
];

export type ContactFieldLabelProps = {
  id?: string;
  label: string;
  required?: boolean;
  optional?: boolean;
};

export function ContactFieldLabel({ id, label, required, optional }: ContactFieldLabelProps) {
  return (
    <span id={id} className="text-[14px] font-semibold text-ink-soft">
      {label}
      {required ? " *" : null}
      {optional ? (
        <>
          {" "}
          <span className="font-normal text-ink-muted">(opcional)</span>
        </>
      ) : null}
    </span>
  );
}

export type ContactInputFieldProps = {
  label: string;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
};

export function ContactInputField({ label, required, optional, children }: ContactInputFieldProps) {
  return (
    <label className="grid gap-1.5">
      <ContactFieldLabel label={label} required={required} optional={optional} />
      {children}
    </label>
  );
}

export type ContactSelectFieldProps = {
  /** Id do rótulo, referenciado pelo `labelId` do `ContactSelect`. */
  id: string;
  label: string;
  children: ReactNode;
};

export function ContactSelectField({ id, label, children }: ContactSelectFieldProps) {
  return (
    <div className="grid gap-1.5">
      <ContactFieldLabel id={id} label={label} required />
      {children}
    </div>
  );
}

export const contactInputClassName =
  "h-12 w-full rounded-[10px] border border-ink/12 bg-white px-3.5 text-[16px] outline-none transition-colors placeholder:text-sand-4 focus:border-brand focus:ring-4 focus:ring-brand/10";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export function ContactPage() {
  const { state } = useRouter();
  const [interests, setInterests] = useState<string[]>(() => (state.servico ? [state.servico] : []));
  const [role, setRole] = useState("");
  const [sector, setSector] = useState(() => state.setor ?? "");
  const [companySize, setCompanySize] = useState("");
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<Pick<LeadSubmissionResult, "demo"> | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);
  const interestOptions = [...solutionSummaries.map((solution) => solution.name), "Ainda não sei"];
  const sectorOptions = [...industrySectors.map((industrySector) => industrySector.name), "Outro"];

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    const formData = new FormData(event.currentTarget);
    const getField = (fieldName: string) => String(formData.get(fieldName) || "").trim();
    const name = getField("nome");
    const email = getField("email");
    const company = getField("empresa");
    const hasMissingFields = !name || !email || !company || !role || !sector || !companySize || !interests.length;

    if (hasMissingFields || !EMAIL_PATTERN.test(email)) {
      setHasTriedSubmit(true);
      setErrorMessage(hasMissingFields ? "Preencha os campos obrigatórios marcados com *." : "Digite um e-mail válido.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitLead({
        nome: name,
        email,
        empresa: company,
        cargo: role,
        setor: sector,
        tamanho: companySize,
        interesses: interests,
        telefone: getField("telefone"),
        desafio: getField("desafio"),
        origem: "site",
      });
      if (!result.ok) throw new Error();
      setSubmission({
        demo: result.demo,
      });
      requestAnimationFrame(() =>
        cardRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        }),
      );
    } catch {
      setErrorMessage("Não conseguimos enviar agora. Tente de novo em instantes ou fale com a gente pelo WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 md:pt-40">
      <ShaderBackground variant="light" intro />
      <div className="container-x relative grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="surge eyebrow">Falar com especialista</p>
          <RevealLines
            as="h1"
            immediate
            delay={200}
            className="h1-display mt-6 text-[clamp(36px,4.4vw,58px)]"
            lines={[
              "Vamos conversar sobre",
              <span className="text-gradient" key="highlight">
                o próximo passo do seu negócio
              </span>,
            ]}
          />
          <p
            className="surge mt-7 max-w-[480px] text-[18px] leading-relaxed text-ink-muted"
            style={{
              animationDelay: ".7s",
            }}
          >
            Conte o seu momento e um especialista da Netuno entra em contato com você pessoalmente.
          </p>
          <div
            className="surge mt-10 flex items-center gap-4"
            style={{
              animationDelay: ".85s",
            }}
          >
            <div className="flex -space-x-3">
              {solutionSummaries.map((solution) => (
                <span
                  className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-sand bg-white text-brand shadow-sm"
                  key={solution.slug}
                >
                  <NamedIcon name={solution.icon} className="h-5 w-5" />
                </span>
              ))}
            </div>
            <p className="text-[14px] leading-snug text-ink-muted">
              Landing pages, sites, e-commerce,
              <br />
              sistemas e IA em um só lugar.
            </p>
          </div>
          <ul
            className="surge mt-10 grid gap-3 text-[15px] text-ink-soft"
            style={{
              animationDelay: "1s",
            }}
          >
            {["Diagnóstico gratuito de 30 minutos", "Proposta com escopo, prazo e investimento", "Sem compromisso"].map(
              (benefit) => (
                <li className="flex items-center gap-3" key={benefit}>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {benefit}
                </li>
              ),
            )}
          </ul>
          <div
            className="surge mt-10 grid gap-2 border-t border-ink/10 pt-6 text-[14px] text-ink-muted"
            style={{
              animationDelay: "1.1s",
            }}
          >
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex flex-wrap items-center gap-x-2 gap-y-0.5 hover:text-brand"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
              {" Prefere conversar agora? Chame no WhatsApp"}
            </a>
            {siteConfig.email && (
              <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <Mail className="h-4 w-4" strokeWidth={1.7} />
                {" Parcerias e outros assuntos: "}
                <span className="font-semibold text-ink">{siteConfig.email}</span>
              </span>
            )}
            <a
              href={companyAddress.map}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2 hover:text-brand"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.7} />
              {" "}
              {companyAddress.short}
            </a>
          </div>
        </div>
        <Reveal variant="scale" delay={300}>
          <div ref={cardRef} className="rounded-[28px] bg-white p-6 shadow-[0_40px_80px_-50px_rgba(7,7,48,.45)] md:p-10">
            {submission ? (
              <div className="fade-swap py-10 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white">
                  <Check className="h-8 w-8" strokeWidth={2.5} />
                </span>
                <h2 className="mt-6 text-[30px] font-semibold tracking-[-0.03em]">Recebemos o seu contato!</h2>
                <p className="mx-auto mt-3 max-w-[400px] text-[16px] leading-relaxed text-ink-muted">
                  Um especialista da Netuno vai entrar em contato com você em breve.
                </p>
                {submission.demo && (
                  <p className="mx-auto mt-4 max-w-[420px] rounded-[10px] bg-sand px-3 py-2 text-[13px] text-ink-muted">
                    Modo demonstração: configure VITE_LEADS_ENDPOINT para receber os contatos de verdade.
                  </p>
                )}
                <PrimaryButton to="/" className="mt-8">
                  Voltar para o início
                </PrimaryButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className={`grid gap-5${hasTriedSubmit ? " nt-tried" : ""}`}>
                <ContactInputField label="Nome" required>
                  <input
                    name="nome"
                    autoComplete="name"
                    required
                    className={contactInputClassName}
                    placeholder="Seu nome"
                  />
                </ContactInputField>
                <ContactInputField label="E-mail corporativo" required>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={contactInputClassName}
                    placeholder="voce@empresa.com"
                  />
                </ContactInputField>
                <div className="grid gap-5 md:grid-cols-2">
                  <ContactInputField label="Empresa" required>
                    <input
                      name="empresa"
                      autoComplete="organization"
                      required
                      className={contactInputClassName}
                      placeholder="Nome da empresa"
                    />
                  </ContactInputField>
                  <ContactSelectField id="nt-lbl-cargo" label="Cargo">
                    <ContactSelect
                      name="cargo"
                      labelId="nt-lbl-cargo"
                      options={contactRoleOptions}
                      value={role}
                      onChange={setRole}
                      invalid={hasTriedSubmit && !role}
                    />
                  </ContactSelectField>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <ContactSelectField id="nt-lbl-setor" label="Setor">
                    <ContactSelect
                      name="setor"
                      labelId="nt-lbl-setor"
                      options={sectorOptions}
                      value={sector}
                      onChange={setSector}
                      invalid={hasTriedSubmit && !sector}
                    />
                  </ContactSelectField>
                  <ContactSelectField id="nt-lbl-tamanho" label="Tamanho da empresa">
                    <ContactSelect
                      name="tamanho"
                      labelId="nt-lbl-tamanho"
                      options={contactCompanySizeOptions}
                      value={companySize}
                      onChange={setCompanySize}
                      invalid={hasTriedSubmit && !companySize}
                    />
                  </ContactSelectField>
                </div>
                <ContactSelectField id="nt-lbl-procura" label="O que você procura?">
                  <ContactSelect
                    name="interesses"
                    labelId="nt-lbl-procura"
                    multiple
                    placeholder="Selecione uma ou mais opções"
                    options={interestOptions}
                    value={interests}
                    onChange={setInterests}
                    invalid={hasTriedSubmit && !interests.length}
                  />
                </ContactSelectField>
                <ContactInputField label="Telefone" optional>
                  <input
                    name="telefone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    className={contactInputClassName}
                    placeholder="+55 41 99999-9999"
                  />
                </ContactInputField>
                <ContactInputField label="Conte um pouco do desafio" optional>
                  <textarea
                    name="desafio"
                    rows={4}
                    className={`${contactInputClassName} h-auto resize-y py-3`}
                    placeholder="Ex.: recebo muitas mensagens no WhatsApp e não consigo responder a tempo."
                  />
                </ContactInputField>
                {errorMessage && (
                  <p className="rounded-[10px] bg-danger/10 px-3 py-2 text-[14px] text-danger">{errorMessage}</p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-grad mt-1 inline-flex h-14 w-full items-center justify-center gap-2 rounded-[14px] text-[16px] font-semibold disabled:opacity-70"
                >
                  {isSubmitting ? <LoaderCircle className="h-5 w-5 animate-spin" /> : null}
                  {isSubmitting ? "Enviando…" : "Quero falar com um especialista"}
                </button>
                <p className="text-center text-[13px] text-ink-muted">
                  Sem compromisso. Seus dados ficam só com a Netuno, conforme a LGPD.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
