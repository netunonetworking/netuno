import Image from "next/image";
import Link from "next/link";
import {
  serviceCards,
  servicesCardIcon,
  servicesHero,
} from "@/data/services";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { ProcessSection } from "@/components/sections/process-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const servicesUrl = `${siteConfig.url}/servicos`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${servicesUrl}#webpage`,
      url: servicesUrl,
      name: "Serviços | Netuno",
      description:
        "Sites institucionais, lojas virtuais, sistemas web e automações desenvolvidos sob medida pela Netuno.",
      inLanguage: "pt-BR",
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${servicesUrl}#services`,
      name: "Serviços da Netuno",
      itemListElement: serviceCards.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: {
            "@id": `${siteConfig.url}/#organization`,
          },
          areaServed: "Brasil",
        },
      })),
    },
  ],
};

export function ServicesPage() {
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
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <FinalCtaSection headingId="services-final-cta-title" />
      </main>

      <SiteFooter />
    </div>
  );
}

function HeroSection() {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="flex w-full justify-center bg-white px-4 pb-8 pt-4 md:px-16 md:pb-16 md:pt-12"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <div className="flex w-full max-w-[848px] flex-col items-center gap-2 border-b border-gray-300 pb-12 text-center">
          <h1
            id="services-hero-title"
            className="w-full max-w-[328px] break-words text-[28px] font-bold leading-[1.1] text-primary md:max-w-[724px] md:text-5xl lg:max-w-[848px] lg:whitespace-nowrap lg:text-[72px]"
          >
            {servicesHero.title}
          </h1>
          <p className="w-full max-w-[646px] text-lg leading-[1.5] text-gray-500">
            {servicesHero.description}
          </p>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="services-list-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <div className="flex w-full flex-col items-center pb-8 text-center">
          <h2
            id="services-list-title"
            className="w-full break-words text-[24px] font-bold leading-[1.1] text-primary md:text-[32px] lg:text-5xl"
          >
            Nossos serviços
          </h2>
        </div>

        <div className="flex w-full flex-col gap-8">
          {serviceCards.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}

          <p className="w-full text-right text-[32px] font-bold leading-[1.1] text-primary md:text-[32px] lg:text-5xl">
            e muito mais...
          </p>
        </div>
      </div>
    </section>
  );
}

type ServiceCardProps = {
  service: (typeof serviceCards)[number];
};

function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="relative flex h-[400px] min-w-0 flex-col items-start justify-end overflow-hidden rounded-[24px] px-4 py-12 text-white md:p-16 lg:flex-row lg:items-end lg:gap-12">
      <Image
        src={service.mobileImage}
        alt=""
        fill
        sizes="(min-width: 768px) 1280px, 328px"
        className="object-cover md:hidden"
      />
      <Image
        src={service.image}
        alt=""
        fill
        sizes="1280px"
        className="hidden object-cover md:block"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black to-black/0" />

      <div className="relative z-10 flex w-full flex-col gap-8 lg:flex-row lg:gap-12">
        <div className="flex min-w-0 flex-col items-start gap-2 leading-[1.1] lg:flex-1">
          <p className="w-full text-sm font-medium">{service.eyebrow}</p>
          <h3 className="w-full text-2xl font-semibold">{service.title}</h3>
        </div>

        <div className="flex min-w-0 flex-col items-start justify-center gap-4 lg:flex-1 lg:flex-row lg:items-center lg:gap-1">
          <p className="min-w-0 flex-1 text-base leading-[1.5]">
            {service.description}
          </p>
          <ServiceCardButton />
        </div>
      </div>
    </article>
  );
}

function ServiceCardButton() {
  return (
    <Link
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-[13px] py-[9px] text-sm font-medium leading-[1.5] text-gray-900 shadow-[0_1px_1px_rgba(0,0,0,0.16)] transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <Image
        src={servicesCardIcon}
        alt=""
        aria-hidden="true"
        width={16}
        height={16}
        className="size-4"
      />
      <span>Solicitar orçamento</span>
    </Link>
  );
}
