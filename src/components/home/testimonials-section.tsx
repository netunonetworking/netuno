"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { clientLogos } from "@/components/brand/client-logos";
import { ChevronLeft, ChevronRight } from "@/components/icons";
import { CountUp } from "@/components/ui/count-up";
import { NamedIcon } from "@/components/ui/named-icon";
import { RevealStagger } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";
import { clientTestimonials, companyStats, googleRatingHighlight, type CompanyStat } from "@/data/social-proof";
import { useInView } from "@/lib/hooks";

export type TestimonialCarouselDotsProps = {
  /** Quantidade de itens do carrossel. */
  count: number;
  activeIndex: number;
  onPick: (index: number) => void;
  /** Ponto ativo em `ink` (padrão) ou na cor da marca. */
  dark?: boolean;
};

export function TestimonialCarouselDots({ count, activeIndex, onPick, dark = true }: TestimonialCarouselDotsProps) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({
        length: count,
      }).map((_, index) => (
        <button
          type="button"
          aria-label={`Item ${index + 1}`}
          onClick={() => onPick(index)}
          className={`h-1.5 rounded-full transition-all duration-500 ${index === activeIndex ? `w-5 ${dark ? "bg-ink" : "bg-brand"}` : "w-1.5 bg-sand-3"}`}
          key={index}
        />
      ))}
    </div>
  );
}

/**
 * Índice de carrossel que avança sozinho a cada `delay` milissegundos enquanto `isEnabled`.
 * O timer recomeça a cada troca de índice (inclusive manual).
 */
export function useAutoAdvanceIndex(
  count: number,
  delay: number,
  isEnabled: boolean,
): [number, Dispatch<SetStateAction<number>>] {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isEnabled || count < 2) return;
    const timeoutId = setTimeout(() => setIndex((current) => (current + 1) % count), delay);
    return () => clearTimeout(timeoutId);
  }, [index, isEnabled, count, delay]);

  return [index, setIndex];
}

/** SVG colorido do logo de cada cliente, pelo nome. */
export const clientColorLogoSvgs: Record<string, string> = Object.fromEntries(
  clientLogos.map((logo) => [logo.name, logo.color]),
);

export type TestimonialClientLogoProps = {
  name: string;
};

/** Logo colorido do cliente; sem logo cadastrado, mostra o nome em texto. */
export function TestimonialClientLogo({ name }: TestimonialClientLogoProps) {
  const logoSvg = clientColorLogoSvgs[name];
  return logoSvg ? (
    <span
      role="img"
      aria-label={name}
      className="client-logo block h-9 text-ink"
      dangerouslySetInnerHTML={{
        __html: logoSvg,
      }}
    />
  ) : (
    <span className="text-[26px] font-bold tracking-[-0.04em] text-ink">{name}</span>
  );
}

type TestimonialSlide = {
  key: string;
  /** Nome do cliente, usado para achar o logo. */
  mark: string;
  text: string;
  who: {
    name: string;
    role: string;
    photo?: string;
  };
};

export type TestimonialsSectionProps = {
  /** `id` da seção (âncora). */
  id?: string;
};

export function TestimonialsSection({ id }: TestimonialsSectionProps) {
  const [carouselRef, isInView] = useInView({
    once: false,
    threshold: 0.3,
  });
  const hasTestimonials = clientTestimonials.length > 0;
  // Sem depoimentos cadastrados, o carrossel mostra o resumo de até três projetos com logo.
  const slides: TestimonialSlide[] = hasTestimonials
    ? clientTestimonials.map((testimonial) => ({
        key: testimonial.name,
        mark: testimonial.company,
        text: `“${testimonial.quote}”`,
        who: {
          name: testimonial.name,
          role: testimonial.role ? `${testimonial.role} na ${testimonial.company}` : testimonial.company,
          photo: testimonial.photo,
        },
      }))
    : projects
        .filter((project) => clientColorLogoSvgs[project.client])
        .slice(0, 3)
        .map((project) => ({
          key: project.slug,
          mark: project.client,
          text: project.summary,
          who: {
            name: "Nome do cliente",
            role: `Cargo na ${project.client}`,
          },
        }));
  const [activeIndex, setActiveIndex] = useAutoAdvanceIndex(slides.length, 7000, isInView);
  const activeSlide = slides[activeIndex];
  const goBy = (offset: number) => setActiveIndex((index) => (index + offset + slides.length) % slides.length);
  // A avaliação do Google entra como quarto card, entre os números da empresa.
  const statCards: (CompanyStat | null)[] = [...companyStats.slice(0, 3), null, ...companyStats.slice(3)];

  return (
    <section id={id} className="section-y container-x">
      <SectionHeading
        title={hasTestimonials ? ["Parceria reconhecida", "por quem confia na gente"] : ["Projetos que falam", "por nós"]}
        sub={hasTestimonials ? undefined : "Marcas e produtos que passaram pelas mãos do nosso time."}
      />
      <div ref={carouselRef} className="relative mx-auto mt-14 max-w-[1240px] md:mt-20">
        <button
          type="button"
          aria-label="Anterior"
          onClick={() => goBy(-1)}
          className="absolute left-0 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-ink transition-colors hover:bg-white md:grid"
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={1.6} />
        </button>
        <button
          type="button"
          aria-label="Próximo"
          onClick={() => goBy(1)}
          className="absolute right-0 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-ink transition-colors hover:bg-white md:grid"
        >
          <ChevronRight className="h-6 w-6" strokeWidth={1.6} />
        </button>
        <div
          className="fade-swap mx-auto flex min-h-[360px] max-w-[820px] flex-col items-center px-2 text-center md:min-h-[380px] md:px-0"
          key={activeSlide.key}
        >
          <div className="flex h-12 items-center">
            <TestimonialClientLogo name={activeSlide.mark} />
          </div>
          <p className="mt-10 text-[clamp(22px,2.4vw,32px)] font-normal leading-[1.4] tracking-[-0.015em] text-ink text-balance">
            {activeSlide.text}
          </p>
          {activeSlide.who && (
            <div className="mt-10 flex items-center gap-3.5 text-left">
              {activeSlide.who.photo ? (
                <img src={activeSlide.who.photo} alt={activeSlide.who.name} className="h-16 w-16 rounded-full object-cover" />
              ) : (
                <span
                  aria-hidden
                  className="h-16 w-16 rounded-full shadow-[inset_-6px_-8px_14px_rgba(7,7,48,.35)]"
                  style={{
                    background: "radial-gradient(circle at 32% 28%, #ffffff 0%, #b9bfff 22%, #1d1df4 62%, #0b0b4a 100%)",
                  }}
                />
              )}
              <div>
                <p className="text-[16px] font-semibold">{activeSlide.who.name}</p>
                <p className="text-[14px] text-ink-muted">{activeSlide.who.role}</p>
              </div>
            </div>
          )}
        </div>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Anterior"
            onClick={() => goBy(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white md:hidden"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <TestimonialCarouselDots count={slides.length} activeIndex={activeIndex} onPick={setActiveIndex} />
          <button
            type="button"
            aria-label="Próximo"
            onClick={() => goBy(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white md:hidden"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
      </div>
      <RevealStagger
        className="mx-auto mt-16 grid max-w-[1320px] gap-3 sm:grid-cols-2 md:mt-24 lg:grid-cols-3"
        step={90}
      >
        {statCards.map((stat) =>
          stat === null ? (
            <div
              className="flex h-full min-h-[240px] flex-col rounded-[18px] bg-white p-8 md:min-h-[290px] md:p-10"
              key="rating"
            >
              <span
                role="img"
                aria-label={googleRatingHighlight.client}
                className="client-logo block h-8"
                dangerouslySetInnerHTML={{
                  __html: clientColorLogoSvgs[googleRatingHighlight.client],
                }}
              />
              <div className="mt-auto">
                <div className="flex gap-1.5" aria-label={`${googleRatingHighlight.score} de 5 estrelas`}>
                  {Array.from({
                    length: 5,
                  }).map((_, index) => (
                    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="#FF3D2E" aria-hidden key={index}>
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-[16px] leading-snug text-ink-muted">
                  {googleRatingHighlight.score}
                  {" de "}
                  {googleRatingHighlight.count}
                  {" avaliações no "}
                  {googleRatingHighlight.source}
                </p>
              </div>
            </div>
          ) : (
            <div
              className="group flex h-full min-h-[240px] flex-col rounded-[18px] bg-white p-8 transition-shadow duration-700 hover:shadow-[0_30px_60px_-40px_rgba(7,7,48,.4)] md:min-h-[290px] md:p-10"
              key={stat.label}
            >
              <NamedIcon
                name={stat.icon}
                className="h-9 w-9 text-brand-night transition-colors duration-500 group-hover:text-brand"
                strokeWidth={1.3}
              />
              <div className="mt-auto">
                <CountUp
                  to={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="text-[clamp(46px,4.4vw,64px)] font-medium leading-none tracking-[-0.04em]"
                />
                <p className="mt-4 max-w-[300px] text-[16px] leading-snug text-ink-muted">{stat.label}</p>
              </div>
            </div>
          ),
        )}
      </RevealStagger>
    </section>
  );
}
