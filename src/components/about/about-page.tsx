"use client";

import { ShaderBackground } from "@/components/fx/shader-background";
import { ClosingCtaSection } from "@/components/home/cta-sections";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { useRegisterSections } from "@/components/layout/layout-context";
import { ProjectMedia } from "@/components/projects/project-media";
import { PrimaryButton } from "@/components/ui/buttons";
import { CountUp } from "@/components/ui/count-up";
import { NamedIcon } from "@/components/ui/named-icon";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { Reveal, RevealStagger } from "@/components/ui/reveal";
import { HandwrittenReveal, RevealLines, ScrollLitText } from "@/components/ui/text-reveal";
import { projects, type MediaTone, type MockupKind } from "@/data/projects";
import { companyStats, type CompanyStat } from "@/data/social-proof";
import { teamMembers } from "@/data/team";
import { scrollToSection } from "@/lib/router";

type AboutHeroFloatingItemBase = {
  /** Posição (e tamanho/visibilidade) do item no hero. */
  className: string;
  /** Classe da animação de flutuação (`float-a`, `float-b`, `float-c`). */
  floatClassName: string;
};

/** Miniatura de um projeto do portfólio (capa ou mockup). */
export type AboutHeroFloatingMock = AboutHeroFloatingItemBase & {
  kind: "mock";
  /** Slug do projeto cuja capa é exibida. */
  slug: string;
  mock: MockupKind;
  tone: MediaTone;
};

/** Etiqueta com ícone (`NamedIcon`) e texto. */
export type AboutHeroFloatingChip = AboutHeroFloatingItemBase & {
  kind: "chip";
  label: string;
  icon: string;
};

/** Foto de um sócio; `label` aparece quando não há foto. */
export type AboutHeroFloatingAvatar = AboutHeroFloatingItemBase & {
  kind: "avatar";
  label: string;
  /** Índice em `teamMembers`. */
  memberIndex: number;
};

/** Elemento flutuante decorativo do hero da página Sobre. */
export type AboutHeroFloatingItem = AboutHeroFloatingMock | AboutHeroFloatingChip | AboutHeroFloatingAvatar;

export const aboutHeroFloatingItems: AboutHeroFloatingItem[] = [
  {
    kind: "mock",
    slug: "trabalha-brasil",
    mock: "landing",
    tone: "mist",
    className: "left-[2%] top-[18%] w-[220px] rotate-[-4deg]",
    floatClassName: "float-a",
  },
  {
    kind: "chip",
    label: "UI/UX design",
    icon: "pen",
    className: "left-[14%] top-[62%]",
    floatClassName: "float-b",
  },
  {
    kind: "mock",
    slug: "agrofly",
    mock: "dashboard",
    tone: "sand",
    className: "left-[-3%] top-[72%] w-[200px] rotate-[3deg] hidden xl:block",
    floatClassName: "float-c",
  },
  {
    kind: "avatar",
    label: "ON",
    memberIndex: 0,
    className: "left-[22%] top-[10%]",
    floatClassName: "float-c",
  },
  {
    kind: "mock",
    slug: "ervario",
    mock: "store",
    tone: "mist",
    className: "right-[2%] top-[16%] w-[230px] rotate-[4deg]",
    floatClassName: "float-b",
  },
  {
    kind: "chip",
    label: "Back-end",
    icon: "boxes",
    className: "right-[16%] top-[66%]",
    floatClassName: "float-a",
  },
  {
    kind: "mock",
    slug: "redtrabaje",
    mock: "chat",
    tone: "brand",
    className: "right-[-2%] top-[62%] w-[190px] rotate-[-3deg] hidden xl:block",
    floatClassName: "float-c",
  },
  {
    kind: "avatar",
    label: "M",
    memberIndex: 1,
    className: "right-[24%] top-[8%]",
    floatClassName: "float-a",
  },
  {
    kind: "chip",
    label: "Front-end",
    icon: "code",
    className: "left-[30%] top-[80%] hidden xl:flex",
    floatClassName: "float-c",
  },
  {
    kind: "avatar",
    label: "C",
    memberIndex: 2,
    className: "right-[30%] top-[84%] hidden xl:grid",
    floatClassName: "float-b",
  },
];

/** Etapa da linha do tempo "Como chegamos aqui". */
export type AboutTimelineEntry = {
  when: string;
  title: string;
  text: string;
};

export const aboutTimelineEntries: AboutTimelineEntry[] = [
  {
    when: "Antes",
    title: "Cada um na sua especialidade",
    text: "Anos de experiência em design de interfaces, front-end e sistemas, cada sócio na sua área.",
  },
  {
    when: "A ideia",
    title: "Três amigos, um mesmo time",
    text: "Juntar design, front-end e back-end para entregar projetos completos, sem intermediários.",
  },
  {
    when: "Hoje",
    title: "Netuno",
    text: "Landing pages, sites, e-commerce, sistemas e IA para negócios de Curitiba e de todo o Brasil.",
  },
  {
    when: "Próximo capítulo",
    title: "O seu projeto",
    text: "A próxima linha desta história pode ser a sua. Vamos conversar?",
  },
];

/** Três primeiros números da empresa mais o destaque de "um time só". */
const aboutStats: CompanyStat[] = [
  companyStats[0],
  companyStats[1],
  companyStats[2],
  {
    value: 1,
    suffix: "",
    prefix: "",
    label: "time só, do briefing ao suporte, sem repasse para terceiros",
    icon: "users",
  },
];

/** Fundo do card de cada sócio, na ordem de `teamMembers`. */
const teamMemberBackgrounds = [
  "linear-gradient(160deg,#e9eaff,#c9cdff)",
  "linear-gradient(160deg,#ecebe6,#d9d6ce)",
  "linear-gradient(160deg,#e9eaff,#b9bfff)",
];

export function AboutPage() {
  useRegisterSections([
    {
      id: "visao",
      label: "Visão",
    },
    {
      id: "depoimentos",
      label: "Depoimentos",
    },
    {
      id: "manifesto",
      label: "Manifesto",
    },
    {
      id: "time",
      label: "Time",
    },
    {
      id: "trajetoria",
      label: "Trajetória",
    },
  ]);

  return (
    <>
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32">
        <ShaderBackground variant="light" intro />
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
          {aboutHeroFloatingItems.map((item, index) => (
            <div className={`absolute ${item.className}`} key={index}>
              <Reveal variant="scale" delay={600 + index * 90} className={item.floatClassName}>
                {item.kind === "mock" && (
                  <div className="overflow-hidden rounded-[16px] shadow-[0_30px_60px_-30px_rgba(7,7,48,.45)]">
                    <div className="aspect-[4/3]">
                      <ProjectMedia
                        media={{
                          mock: item.mock,
                          tone: item.tone,
                          image: projects.find((project) => project.slug === item.slug)?.cover.image,
                        }}
                      />
                    </div>
                  </div>
                )}
                {item.kind === "chip" && (
                  <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold shadow-[0_16px_40px_-20px_rgba(7,7,48,.4)]">
                    <NamedIcon name={item.icon} className="h-4 w-4 text-brand" />
                    {item.label}
                  </span>
                )}
                {item.kind === "avatar" && (
                  <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-brand-light to-brand-night text-[17px] font-semibold text-white shadow-[0_16px_40px_-18px_rgba(7,7,48,.5)]">
                    {teamMembers[item.memberIndex].photo ? (
                      <img
                        src={teamMembers[item.memberIndex].photo}
                        alt={teamMembers[item.memberIndex].name}
                        className="h-full w-full object-cover object-[50%_25%]"
                      />
                    ) : (
                      item.label
                    )}
                  </span>
                )}
              </Reveal>
            </div>
          ))}
        </div>
        <div className="container-x relative">
          <div className="mx-auto max-w-[820px] text-center">
            <p className="surge eyebrow">Sobre nós</p>
            <h1 className="h1-display mt-6 text-[clamp(42px,6vw,80px)]">
              <HandwrittenReveal immediate className="pr-2 text-[1.1em] text-brand">
                Três especialistas,
              </HandwrittenReveal>
              <RevealLines as="span" immediate delay={700} className="block" lines={["um só time."]} />
            </h1>
            <p
              className="surge mx-auto mt-7 max-w-[560px] text-[18px] leading-relaxed text-ink-muted"
              style={{
                animationDelay: "1.1s",
              }}
            >
              Design, front-end e back-end trabalhando juntos, do primeiro rascunho ao crescimento do seu negócio.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("visao")}
              aria-label="Rolar para baixo"
              className="surge mx-auto mt-12 grid h-12 w-12 place-items-center rounded-full border border-ink/10 bg-white transition-colors hover:border-brand hover:text-brand"
              style={{
                animationDelay: "1.3s",
              }}
            >
              <ArrowDown className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </section>
      <section id="visao" className="section-y container-x">
        <div className="mx-auto max-w-[980px] text-center">
          <RevealLines
            className="text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.05] tracking-[-0.035em]"
            lines={[
              "Código qualquer um gera.",
              <span className="text-gradient" key="highlight">
                Resultado exige entender o negócio.
              </span>,
            ]}
          />
          <Reveal
            as="p"
            delay={250}
            className="mx-auto mt-8 max-w-[640px] text-[18px] leading-relaxed text-ink-muted"
          >
            A tecnologia ficou mais rápida e mais barata. O que continua raro é saber o que construir, para quem e por
            quê. É aí que a Netuno começa todo projeto.
          </Reveal>
        </div>
        <RevealStagger className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" step={100}>
          {aboutStats.map((stat) => (
            <div className="h-full rounded-[22px] bg-white p-7" key={stat.label}>
              <CountUp
                to={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                className="text-[56px] font-semibold leading-none tracking-[-0.05em]"
              />
              <p className="mt-4 text-[16px] leading-snug text-ink-muted">{stat.label}</p>
            </div>
          ))}
        </RevealStagger>
      </section>
      <TestimonialsSection id="depoimentos" />
      <section id="manifesto" className="container-x py-10">
        <div className="relative isolate overflow-hidden rounded-[32px] px-7 py-20 text-white md:px-20 md:py-32">
          <ShaderBackground variant="dark" speed={0.7} />
          <div className="relative mx-auto max-w-[900px]">
            <Reveal as="p" className="eyebrow mb-10 !text-white/60">
              Manifesto
            </Reveal>
            <div className="grid gap-10 text-[clamp(22px,2.6vw,34px)] font-medium leading-[1.35] tracking-[-0.02em]">
              <ScrollLitText
                dark
                text="Acreditamos que todo negócio, do consultório ao comércio do bairro, merece a mesma tecnologia das grandes empresas."
              />
              <ScrollLitText
                dark
                text="Acreditamos em design que vende, em código que não quebra e em IA que trabalha a favor das pessoas, e não no lugar delas."
              />
              <ScrollLitText
                dark
                text="Por isso, começamos pelo seu negócio e não pela ferramenta. Explicamos tudo com clareza, entregamos o que prometemos e seguimos juntos depois do lançamento."
              />
            </div>
            <Reveal className="mt-14">
              <p className="serif-accent text-[clamp(30px,3.4vw,46px)] text-white/90">Netuno.</p>
            </Reveal>
          </div>
        </div>
      </section>
      <section id="time" className="section-y container-x">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal as="p" className="eyebrow mb-5">
            Liderança
          </Reveal>
          <RevealLines className="h2-display" lines={["Quem cuida", "do seu projeto"]} />
        </div>
        <RevealStagger className="mt-14 grid gap-4 md:grid-cols-3" step={120}>
          {teamMembers.map((member, index) => (
            <div className="flex h-full flex-col overflow-hidden rounded-[24px] bg-white" key={member.name}>
              <div
                className="relative grid aspect-[4/3.4] place-items-center overflow-hidden"
                style={{
                  background: teamMemberBackgrounds[index],
                }}
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`Foto de ${member.name}`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
                  />
                ) : (
                  <>
                    <span className="text-[96px] font-semibold tracking-[-0.06em] text-brand/90">{member.initials}</span>
                    <PlaceholderBadge className="absolute left-4 top-4 bg-white/70">Foto a enviar</PlaceholderBadge>
                  </>
                )}
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{member.name}</h3>
                <p className="mt-0.5 text-[14px] font-semibold text-brand">{member.role}</p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-muted">{member.bio}</p>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1 text-[14px] font-semibold text-ink hover:text-brand"
                  >
                    {"LinkedIn "}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </RevealStagger>
      </section>
      <section id="trajetoria" className="section-y container-x">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal as="p" className="eyebrow mb-5">
            Trajetória
          </Reveal>
          <RevealLines className="h2-display" lines={["Como chegamos aqui"]} />
          <Reveal delay={200} className="mt-5" />
        </div>
        <div className="relative mx-auto mt-16 max-w-[980px]">
          <span className="absolute bottom-0 left-[15px] top-0 w-px bg-ink/12 md:left-1/2" aria-hidden />
          <div className="grid gap-14">
            {aboutTimelineEntries.map((entry, index) => {
              const isLast = index === aboutTimelineEntries.length - 1;
              return (
                <Reveal className="relative grid gap-4 pl-12 md:grid-cols-2 md:gap-16 md:pl-0" key={entry.when}>
                  <span
                    className={`absolute left-[9px] top-2 h-[13px] w-[13px] rounded-full border-[3px] border-sand md:left-1/2 md:-translate-x-1/2 ${isLast ? "bg-brand shadow-[0_0_0_6px_rgba(29,29,244,.15)]" : "bg-ink"}`}
                  />
                  <div className="md:pt-0.5 md:text-right">
                    <p className="text-[clamp(26px,2.6vw,36px)] font-semibold tracking-[-0.03em]">{entry.when}</p>
                  </div>
                  <div className="rounded-[20px] bg-white p-6">
                    <h3 className="text-[19px] font-semibold tracking-[-0.015em]">{entry.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{entry.text}</p>
                    {isLast && (
                      <PrimaryButton to="/contato" size="sm" className="mt-5">
                        Começar o meu projeto
                      </PrimaryButton>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <ClosingCtaSection />
    </>
  );
}
