import Image from "next/image";
import Link from "next/link";
import {
  assetPath,
  clientLogos,
  faqs,
  featureCards,
  processSteps,
  specialties,
  testimonialCards,
} from "@/data/home";
import { CtaButton } from "@/components/cta-button";
import { PortfolioCarousel } from "@/components/home/portfolio-carousel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: "Netuno",
      url: siteConfig.url,
      logo: `${siteConfig.url}/assets/figma/logo-blue.svg`,
      description: siteConfig.description,
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      inLanguage: "pt-BR",
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#service`,
      name: "Desenvolvimento de sites e sistemas web sob medida",
      provider: {
        "@id": `${siteConfig.url}/#organization`,
      },
      areaServed: "Brasil",
      serviceType: [
        "Criação de sites",
        "Desenvolvimento de sistemas web",
        "Landing pages",
        "SEO técnico",
        "Automações",
      ],
    },
  ],
};

export function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader />

      <main>
        <HeroSection />
        <FirstImpressionSection />
        <SpecialtiesSection />
        <PortfolioSection />
        <ProcessSection />
        <FaqSection />
        <TestimonialsSection />
        <FinalCtaSection />
      </main>

      <SiteFooter />
      <FloatingWhatsapp />
    </div>
  );
}

function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex w-full justify-center bg-white px-4 pb-8 pt-4 md:px-16 md:py-16 lg:pb-16 lg:pt-12"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <div className="flex min-w-0 w-full flex-col items-center pb-8 text-center">
          <div className="flex min-w-0 w-full flex-col items-center gap-2 pb-8">
            <h1
              id="hero-title"
              className="w-full max-w-[328px] break-words text-[32px] font-bold leading-[1.1] text-primary md:max-w-[640px] md:text-[48px] lg:max-w-[1280px] lg:text-[72px]"
            >
              <span className="lg:hidden">
                Desenvolvemos sites e Sistemas web sob medida para o seu negócio
              </span>
              <span className="hidden lg:block">
                <span className="block">Desenvolvemos sites e Sistemas web</span>
                <span className="block">sob medida para o seu negócio</span>
              </span>
            </h1>
            <p className="w-full max-w-[328px] text-sm font-normal leading-[1.5] text-gray-500 md:max-w-[614px] md:text-lg">
              Da primeira ideia ao produto final, cuidamos de todo o processo
              de design, desenvolvimento e implementação para criar soluções
              digitais modernas, rápidas e preparadas para crescer junto com
              sua empresa.
            </p>
          </div>

          <CtaButton className="w-full md:w-[240px]">
            Solicitar orçamento
          </CtaButton>
        </div>

        <div
          aria-label="Clientes e parceiros"
          className="flex min-w-0 w-full max-w-[328px] flex-wrap items-center justify-center gap-x-4 gap-y-4 overflow-hidden border-t border-gray-300 pt-6 md:max-w-[640px] md:gap-x-6 md:gap-y-6 md:pt-8 lg:max-w-[848px]"
        >
          {clientLogos.map((logo) => (
            <Image
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              width={120}
              height={64}
              className="h-16 w-[120px] object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FirstImpressionSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="first-impression-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <div className="flex w-full flex-col items-center gap-2 text-center">
          <h2
            id="first-impression-title"
            className="w-full max-w-[814px] break-words text-[24px] font-bold leading-[1.1] text-primary md:max-w-[414px] md:text-[32px] lg:max-w-[814px] lg:text-5xl"
          >
            Seu site é a primeira impressão que sua empresa transmite
          </h2>
          <p className="max-w-[516px] text-sm leading-[1.5] text-gray-500 md:text-lg">
            Antes de entrar em contato, solicitar um orçamento ou contratar
            seus serviços, seus clientes pesquisam sua empresa na internet.
          </p>
        </div>

        <div className="grid w-full gap-4 py-6 md:py-8 lg:grid-cols-3">
          {featureCards.map((card) => (
            <article
              key={card.title}
              className="flex min-w-0 flex-col items-start overflow-hidden rounded-2xl bg-primary px-4 py-8 text-white md:py-10"
            >
              <div className="relative hidden h-[324px] w-full overflow-hidden rounded-2xl md:block">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 384px, 100vw"
                  className="object-contain lg:object-cover"
                />
              </div>
              <div className="flex w-full flex-col items-start md:pt-10">
                <h3 className="text-[32px] font-semibold leading-[1.1]">
                  {card.title}
                </h3>
                <p className="mt-2 text-lg leading-[1.5]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <CtaButton tone="secondary" className="w-full lg:w-[240px]">
          Solicitar orçamento
        </CtaButton>
      </div>
    </section>
  );
}

function SpecialtiesSection() {
  return (
    <section
      aria-labelledby="specialties-title"
      className="flex w-full justify-center bg-secondary px-4 py-8 text-white md:p-16"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <h2
          id="specialties-title"
          className="w-full max-w-[524px] break-words text-[24px] font-bold leading-[1.1] md:text-[40px] lg:text-5xl"
        >
          A Netuno é especialista em diversas coisas:
        </h2>
        <ul className="flex w-full max-w-[498px] flex-wrap items-center gap-2 md:max-w-full lg:max-w-[498px]">
          {specialties.map((specialty) => (
            <li key={specialty}>
              <span className="inline-flex h-[34px] items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-[15px] py-[9px] text-sm font-medium leading-[1.5]">
                {specialty}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PortfolioSection() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center gap-8">
        <div className="flex w-full flex-col items-center gap-2 text-center">
          <h2
            id="portfolio-title"
            className="w-full max-w-[458px] break-words text-[24px] font-bold leading-[1.1] text-primary md:text-[32px] lg:max-w-[620px] lg:text-5xl"
          >
            Soluções criadas para diferentes necessidades
          </h2>
          <p className="max-w-[444px] text-sm leading-[1.5] text-gray-500 md:text-base">
            Cada projeto possui desafios únicos. Por isso desenvolvemos
            soluções personalizadas de acordo com os objetivos de cada cliente.
          </p>
        </div>

        <PortfolioCarousel />
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section
      aria-labelledby="process-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <div className="flex w-full flex-col items-center gap-2 pb-8 text-center lg:pb-8">
          <h2
            id="process-title"
            className="w-full break-words text-[24px] font-bold leading-[1.1] text-primary md:text-[32px] lg:text-5xl"
          >
            Um processo simples e transparente
          </h2>
          <p className="text-sm leading-[1.5] text-gray-500 md:text-lg">
            Entendemos seu negócio, seus desafios e seus objetivos.
          </p>
        </div>

        <div className="grid w-full items-center gap-12 lg:grid-cols-[524px_1fr] lg:gap-16">
          <div className="flex w-full flex-col items-start gap-6 md:gap-12">
            <h3 className="w-full text-center text-[20px] font-semibold leading-[1.1] lg:text-left lg:text-[32px]">
              Por que você sempre deve escolher a Netuno em primeiro lugar.
            </h3>

            <ol className="flex w-full flex-col gap-6 lg:gap-8">
              {processSteps.map((step) => (
                <li
                  key={step.title}
                  className="flex w-full flex-col items-center gap-4 text-center lg:items-start lg:text-left"
                >
                  <span className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gray-100 px-[14px] py-2 text-sm font-medium leading-[1.5] text-gray-900">
                    <span className="grid size-6 place-items-center rounded-md border border-gray-300 bg-white shadow-[0_1px_1px_rgba(0,0,0,0.16)]">
                      <Image
                        src={step.icon}
                        alt=""
                        aria-hidden="true"
                        width={16}
                        height={16}
                        className="size-4"
                      />
                    </span>
                    {step.eyebrow}
                  </span>
                  <span className="block">
                    <strong className="block text-[20px] font-bold leading-[1.5] md:text-2xl">
                      {step.title}
                    </strong>
                    <span className="block text-sm leading-[1.5] text-gray-500 md:text-base">
                      {step.description}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <CtaButton className="w-full">
              Solicitar orçamento
            </CtaButton>
          </div>

          <div className="relative hidden aspect-[550/600] min-w-0 overflow-hidden rounded-2xl lg:block">
            <Image
              src={assetPath("process-image.png")}
              alt="Cliente usando celular durante processo digital da Netuno"
              fill
              sizes="(min-width: 1024px) 692px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section
      aria-labelledby="faq-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="flex w-full max-w-[1280px] items-center">
        <div className="grid w-full gap-8 md:gap-12 lg:grid-cols-[416px_632px] lg:justify-between">
          <h2
            id="faq-title"
            className="break-words text-center text-[24px] font-bold leading-[1.1] text-primary md:text-[32px] lg:text-left lg:text-[80px]"
          >
            Perguntas Frequentes
          </h2>

          <div className="flex w-full flex-col gap-6">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="faq-details group border-b border-gray-300 pb-6"
              >
                <summary className="flex cursor-pointer list-none items-start gap-4 text-left text-lg font-bold leading-[1.5] text-black">
                  <span className="flex-1">{faq.question}</span>
                  <span className="grid size-6 shrink-0 place-items-center transition group-open:rotate-45">
                    <Image
                      src={assetPath("faq-plus.svg")}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                      className="size-6"
                    />
                  </span>
                </summary>
                <p className="pt-4 text-base leading-[1.6] text-gray-500">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-title"
      className="flex w-full justify-center bg-black px-4 py-8 md:p-16"
    >
      <h2 id="testimonials-title" className="sr-only">
        Depoimentos de clientes
      </h2>
      <div className="hidden w-full max-w-[1280px] gap-2 lg:grid lg:grid-cols-[308px_1fr_308px]">
        <div className="grid gap-2">
          <ImageTile
            src={assetPath("testimonial-marina.png")}
            alt="Marina Costa"
            rounded="rounded-2xl"
          />
          <ImageTile
            src={assetPath("testimonial-man-cap.png")}
            alt="Cliente da Netuno"
            rounded="rounded-full"
          />
          <SmallTestimonial card={testimonialCards[0]} />
        </div>

        <div className="grid gap-2">
          <article className="flex min-h-[624px] flex-col items-start rounded-2xl bg-white px-8 py-12 md:px-12 md:py-16">
            <Image
              src={assetPath("quotes.svg")}
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="size-10"
            />
            <div className="mt-8 flex flex-1 flex-col justify-end gap-8">
              <blockquote className="text-[40px] font-medium leading-[1.1] text-black md:text-5xl">
                A Netuno transformou uma ideia complexa em um produto digital
                simples, moderno e pronto para crescer!
              </blockquote>
              <div>
                <p className="text-2xl font-medium leading-[1.1]">
                  Luiz Fernandes
                </p>
                <p className="mt-2 text-base leading-[1.5] text-gray-500">
                  Gerente Geral
                </p>
              </div>
              <div className="flex items-center justify-between">
                <Image
                  src={assetPath("testimonial-newupware-logo.png")}
                  alt="NewUpware"
                  width={116}
                  height={48}
                  className="h-12 w-[116px] object-contain object-left"
                />
                <ArrowButton />
              </div>
            </div>
          </article>
          <SmallTestimonial card={testimonialCards[1]} wide />
        </div>

        <div className="grid gap-2 lg:content-end">
          <ImageTile
            src={assetPath("testimonial-curly.png")}
            alt="Camila Santos"
            rounded="rounded-full"
          />
          <ImageTile
            src={assetPath("testimonial-businessman.png")}
            alt="Cliente da Netuno"
            rounded="rounded-2xl"
          />
          <SmallTestimonial card={testimonialCards[2]} />
        </div>
      </div>

      <div className="flex w-full max-w-[640px] flex-col gap-2 lg:hidden">
        <article className="flex flex-col items-start rounded-2xl bg-white px-4 py-8 md:px-12 md:py-16">
          <Image
            src={assetPath("quotes.svg")}
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="size-10"
          />
          <div className="mt-6 flex w-full flex-col gap-6 md:mt-8 md:gap-8">
            <blockquote className="text-[24px] font-medium leading-[1.1] text-black md:text-[40px]">
              A Netuno transformou uma ideia complexa em um produto digital
              simples, moderno e pronto para crescer!
            </blockquote>
            <div>
              <p className="text-2xl font-medium leading-[1.1]">
                Luiz Fernandes
              </p>
              <p className="mt-2 text-base leading-[1.5] text-gray-500">
                Gerente Geral
              </p>
            </div>
            <div className="flex items-center justify-between">
              <Image
                src={assetPath("testimonial-newupware-logo.png")}
                alt="NewUpware"
                width={116}
                height={48}
                className="h-12 w-[116px] object-contain object-left"
              />
              <ArrowButton />
            </div>
          </div>
        </article>

        {testimonialCards.map((card) => (
          <StackedTestimonial key={card.author} card={card} />
        ))}
      </div>
    </section>
  );
}

type SmallTestimonialProps = {
  card: (typeof testimonialCards)[number];
  wide?: boolean;
};

function SmallTestimonial({ card, wide = false }: SmallTestimonialProps) {
  return (
    <article
      className={[
        "flex h-[226px] flex-col justify-center rounded-2xl bg-white p-8",
        wide ? "w-full" : "w-full",
      ].join(" ")}
    >
      <div className="flex h-full flex-col justify-between">
        <div>
          <blockquote className="text-2xl font-medium leading-[1.1] text-black">
            {card.quote}
          </blockquote>
          <p className="mt-2 text-base leading-[1.5] text-gray-500">
            {card.author}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <Image
            src={card.logo}
            alt={card.logoAlt}
            width={116}
            height={48}
            className="h-12 w-[116px] object-contain object-left"
          />
          <ArrowButton />
        </div>
      </div>
    </article>
  );
}

function StackedTestimonial({ card }: { card: (typeof testimonialCards)[number] }) {
  return (
    <article className="flex flex-col justify-center rounded-2xl bg-white px-4 py-8 md:p-8">
      <div className="flex flex-col gap-6 md:gap-8">
        <div>
          <blockquote className="text-[20px] font-medium leading-[1.1] text-black md:text-2xl">
            {card.quote}
          </blockquote>
          <p className="mt-2 text-base leading-[1.5] text-gray-500">
            {card.author}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <Image
            src={card.logo}
            alt={card.logoAlt}
            width={116}
            height={48}
            className="h-12 w-[116px] object-contain object-left"
          />
          <ArrowButton />
        </div>
      </div>
    </article>
  );
}

function ImageTile({
  src,
  alt,
  rounded,
}: {
  src: string;
  alt: string;
  rounded: string;
}) {
  return (
    <div className={`relative aspect-square overflow-hidden ${rounded}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="308px"
        className="object-cover"
      />
    </div>
  );
}

function ArrowButton() {
  return (
    <span
      aria-hidden="true"
      className="grid size-12 place-items-center rounded-full bg-gray-200"
    >
      <Image
        src={assetPath("arrow-up-right.svg")}
        alt=""
        width={24}
        height={24}
        className="size-6"
      />
    </span>
  );
}

function FinalCtaSection() {
  return (
    <section
      id="contato"
      aria-labelledby="final-cta-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="relative flex h-[345px] min-w-0 w-full max-w-[1280px] items-center justify-center overflow-hidden rounded-[32px] px-4 py-8 md:h-[347px] md:px-8 md:py-10 lg:h-[320px]">
        <Image
          src={assetPath("cta-background.png")}
          alt=""
          fill
          sizes="1280px"
          className="object-cover"
        />
        <div className="relative z-10 flex w-full max-w-[656px] flex-col items-center justify-center gap-6 text-center text-white">
          <div className="flex w-full flex-col items-center gap-2">
            <h2
              id="final-cta-title"
              className="w-full break-words text-[32px] font-bold leading-[1.1] md:text-5xl"
            >
              Seu próximo projeto começa com uma conversa
            </h2>
            <p className="text-base leading-[1.5] md:text-lg">
              Se você precisa de um site moderno, um sistema web personalizado
              ou quer evoluir uma solução existente, estamos prontos para
              transformar sua ideia em realidade.
            </p>
          </div>
          <CtaButton tone="secondary" className="w-full lg:w-[240px]">
            Solicitar orçamento
          </CtaButton>
        </div>
      </div>
    </section>
  );
}

function FloatingWhatsapp() {
  return (
    <Link
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a Netuno pelo WhatsApp"
      className="fixed bottom-4 right-4 z-40 grid size-16 place-items-center rounded-full border border-[#25d366] bg-[#25d366] p-[9px] shadow-[inset_0_2px_0_rgba(255,255,255,0.15),0_12px_30px_rgba(37,211,102,0.3)] transition hover:scale-105 md:bottom-8 md:right-8 lg:right-4"
    >
      <Image
        src={assetPath("whatsapp-icon.svg")}
        alt=""
        aria-hidden="true"
        width={32}
        height={32}
        className="size-8"
      />
    </Link>
  );
}
