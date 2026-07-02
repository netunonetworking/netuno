import Image from "next/image";
import Link from "next/link";
import {
  portfolioGallery,
  portfolioHero,
  portfolioIntroParagraphs,
  portfolioStartProject,
  portfolioStats,
} from "@/data/portfolio";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { StartProjectBand } from "@/components/sections/start-project-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const portfolioUrl = `${siteConfig.url}/portfolio`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${portfolioUrl}#webpage`,
      url: portfolioUrl,
      name: "Portifólio | Netuno",
      description:
        "Conheça projetos de sites, sistemas web e soluções digitais desenvolvidos pela Netuno.",
      inLanguage: "pt-BR",
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${portfolioUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: siteConfig.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Portifólio",
          item: portfolioUrl,
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${portfolioUrl}#projects`,
      name: "Projetos do portifólio da Netuno",
      itemListElement: portfolioGallery.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          image: `${siteConfig.url}${project.image}`,
          creator: {
            "@id": `${siteConfig.url}/#organization`,
          },
        },
      })),
    },
  ],
};

export function PortfolioPage() {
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
        <IntroSection />
        <GallerySection />
        <div className="hidden lg:block">
          <StartProjectBand
            headingId="portfolio-start-project-title"
            title={portfolioStartProject.title}
            avatars={portfolioStartProject.avatars}
            arrow={portfolioStartProject.arrow}
          />
        </div>
        <FinalCtaSection headingId="portfolio-final-cta-title" />
      </main>

      <SiteFooter />
    </div>
  );
}

function HeroSection() {
  return (
    <section
      aria-labelledby="portfolio-hero-title"
      className="flex w-full justify-center bg-white px-4 pb-8 pt-4 md:px-16 md:pb-16 md:pt-12 lg:py-16"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <h1
          id="portfolio-hero-title"
          className="w-full max-w-[724px] break-words text-center text-[32px] font-bold leading-[1.1] text-primary md:text-5xl lg:max-w-[1280px] lg:text-[96px]"
        >
          {portfolioHero.title}
        </h1>

        <div className="flex w-full flex-col items-center gap-6 pt-8 md:flex-row md:items-start md:justify-center md:gap-16 md:pt-12 lg:justify-between">
          <PortfolioPrimaryButton
            href="#portfolio-projects"
            className="w-full md:w-[188px]"
          >
            {portfolioHero.ctaLabel}
          </PortfolioPrimaryButton>

          <p className="w-full text-lg leading-[1.5] text-gray-500 md:min-w-0 md:flex-1 lg:w-[500px] lg:flex-none">
            {portfolioHero.description}
          </p>
        </div>
      </div>
    </section>
  );
}

function IntroSection() {
  return (
    <section
      aria-labelledby="portfolio-intro-title"
      className="flex min-h-[736px] w-full justify-center bg-[#f5f5f4] px-4 py-8 md:min-h-[516px] md:p-16 lg:min-h-[371px]"
    >
      <h2 id="portfolio-intro-title" className="sr-only">
        Resultados e forma de trabalho
      </h2>

      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-16">
        <dl className="flex w-full flex-col gap-4 font-medium md:flex-row md:gap-8 lg:min-w-0 lg:flex-1">
          {portfolioStats.map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-0 flex-1 flex-col items-start justify-center"
            >
              <dt className="w-full text-[32px] leading-[1.1] text-black md:text-5xl">
                {stat.value}
              </dt>
              <dd className="w-full text-xl leading-[1.5] text-gray-700">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>

        <div className="w-full text-[17px] leading-[1.5] text-gray-500 lg:min-w-0 lg:flex-1 lg:text-base">
          <div className="space-y-[1.5em]">
            {portfolioIntroParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section
      id="portfolio-projects"
      aria-labelledby="portfolio-projects-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <h2 id="portfolio-projects-title" className="sr-only">
        Projetos do portifólio
      </h2>

      <div className="grid min-w-0 w-full max-w-[1280px] grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
        {portfolioGallery.map((project) => (
          <article
            key={project.title}
            className="relative aspect-[550/600] min-w-0 overflow-hidden rounded-2xl"
          >
            <Image
              src={project.image}
              alt={`Projeto ${project.title} desenvolvido pela Netuno`}
              fill
              sizes="(min-width: 768px) 50vw, 328px"
              className="object-cover"
            />
          </article>
        ))}
      </div>
    </section>
  );
}

type PortfolioPrimaryButtonProps = {
  href: string;
  children: string;
  className?: string;
};

function PortfolioPrimaryButton({
  href,
  children,
  className = "",
}: PortfolioPrimaryButtonProps) {
  return (
    <Link
      href={href}
      className={[
        "inline-flex min-h-10 items-center justify-center gap-2 overflow-hidden rounded-full border border-primary bg-primary px-[13px] py-[9px] text-sm font-medium leading-[1.5] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.15)] transition hover:bg-[#0f0fe8] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className,
      ].join(" ")}
    >
      <Image
        src="/assets/figma/button-icon-white.svg"
        alt=""
        aria-hidden="true"
        width={16}
        height={16}
        className="size-4"
      />
      <span className="whitespace-nowrap">{children}</span>
    </Link>
  );
}
