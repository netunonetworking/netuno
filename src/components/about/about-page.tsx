import Image from "next/image";
import {
  aboutContentBlocks,
  aboutFinalCta,
  aboutHero,
  aboutStartProject,
  aboutStats,
  aboutStory,
} from "@/data/about";
import { CtaButton } from "@/components/cta-button";
import { StartProjectBand } from "@/components/sections/start-project-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const aboutUrl = `${siteConfig.url}/quem-somos`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${aboutUrl}#webpage`,
      url: aboutUrl,
      name: "Quem somos | Netuno",
      description:
        "Conheça a Netuno, a equipe por trás de sites e sistemas web sob medida para empresas.",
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
      "@id": `${aboutUrl}#breadcrumb`,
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
          name: "Quem somos",
          item: aboutUrl,
        },
      ],
    },
  ],
};

export function AboutPage() {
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
        <StorySection />
        <ContentBlockSection block={aboutContentBlocks[0]} imageSide="left" />
        <ContentBlockSection block={aboutContentBlocks[1]} imageSide="right" />
        <StartProjectBand
          headingId="about-start-project-title"
          title={aboutStartProject.title}
          avatars={aboutStartProject.avatars}
          arrow={aboutStartProject.arrow}
        />
        <FinalCtaSection />
      </main>

      <SiteFooter />
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="quem-somos"
      aria-labelledby="about-hero-title"
      className="flex w-full justify-center bg-white px-4 pb-8 pt-4 md:px-16 md:pb-16 md:pt-12 lg:pb-16 lg:pt-12"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <div className="flex min-w-0 w-full flex-col items-center gap-2 pb-6 text-center md:pb-8">
          <h1
            id="about-hero-title"
            className="w-full max-w-[328px] break-words text-[31px] font-bold leading-[1.1] text-primary md:max-w-[640px] md:text-[48px] lg:max-w-[820px] lg:text-[72px]"
          >
            <span className="md:hidden">
              Conheça quem constrói
              <br />
              projetos de verdade
            </span>
            <span className="hidden md:inline lg:hidden">{aboutHero.title}</span>
            <span className="hidden lg:inline">
              <span className="block whitespace-nowrap">
                Conheça quem constrói
              </span>
              <span className="block whitespace-nowrap">
                projetos de verdade
              </span>
            </span>
          </h1>
          <p className="w-full max-w-[328px] text-[15px] font-normal leading-[1.5] text-gray-500 md:max-w-[640px] md:text-lg lg:max-w-[964px]">
            {aboutHero.description}
          </p>
        </div>

        <div className="relative h-[300px] w-full max-w-[328px] overflow-hidden rounded-2xl md:hidden">
          <Image
            src={aboutHero.images.panelMobile}
            alt="Símbolo da Netuno em fundo azul"
            fill
            priority
            sizes="328px"
            className="object-cover"
          />
        </div>

        <div className="relative hidden h-[402px] w-full max-w-[640px] overflow-hidden rounded-2xl md:block lg:hidden">
          <Image
            src={aboutHero.images.panelTablet}
            alt="Símbolo da Netuno em fundo azul"
            fill
            priority
            sizes="640px"
            className="object-cover"
          />
        </div>

        <div
          aria-label="Fotos e indicadores da Netuno"
          className="hidden h-[768px] w-full gap-4 lg:flex"
        >
          <div className="relative h-full min-w-0 flex-1 overflow-hidden rounded-2xl">
            <Image
              src={aboutHero.images.left}
              alt="Equipe trabalhando em projeto digital da Netuno"
              fill
              priority
              sizes="416px"
              className="object-cover"
            />
          </div>

          <div className="flex h-full min-w-0 flex-1 flex-col gap-4">
            <StatCard
              className="h-[230px]"
              value={aboutHero.desktopStats[0].value}
              description={aboutHero.desktopStats[0].description}
            />
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl">
              <Image
                src={aboutHero.images.panelDesktop}
                alt="Símbolo da Netuno em fundo azul"
                fill
                sizes="416px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex h-full min-w-0 flex-1 flex-col gap-4">
            <div className="relative h-[428px] w-full overflow-hidden rounded-2xl">
              <Image
                src={aboutHero.images.right}
                alt="Profissional da Netuno criando uma interface digital"
                fill
                priority
                sizes="416px"
                className="object-cover"
              />
            </div>
            <StatCard
              className="h-[324px]"
              value={aboutHero.desktopStats[1].value}
              description={aboutHero.desktopStats[1].description}
              splitValue
            />
          </div>
        </div>
      </div>
    </section>
  );
}

type StatCardProps = {
  value: string;
  description: string;
  className?: string;
  splitValue?: boolean;
};

function StatCard({
  value,
  description,
  className = "",
  splitValue = false,
}: StatCardProps) {
  const valueContent = splitValue ? (
    <>
      <span className="block">+20</span>
      <span className="block">projetos</span>
    </>
  ) : (
    value
  );

  return (
    <article
      className={[
        "flex w-full flex-col items-start rounded-[32px] bg-primary px-8 py-12 text-white",
        className,
      ].join(" ")}
    >
      <p className="w-full text-[64px] font-semibold leading-[1.1]">
        {valueContent}
      </p>
      <p className="mt-10 w-full text-base leading-[1.5]">{description}</p>
    </article>
  );
}

function StorySection() {
  return (
    <section
      aria-labelledby="about-story-title"
      className="flex w-full justify-center bg-[#f5f5f4] px-4 py-8 md:p-16"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-start">
        <div className="flex w-full flex-col gap-2 pb-8 md:pb-16 lg:flex-row lg:items-start">
          <h2
            id="about-story-title"
            className="w-full break-words text-[22px] font-bold leading-[1.1] text-black md:text-[64px] lg:w-[630px] lg:shrink-0"
          >
            {aboutStory.title}
          </h2>

          <div className="w-full text-sm leading-[1.5] text-gray-500 md:text-[17px] lg:min-w-0 lg:flex-1 lg:text-lg">
            <ParagraphStack paragraphs={aboutStory.paragraphs} />
          </div>
        </div>

        <dl className="flex w-full flex-col gap-4 font-medium md:flex-row md:gap-10">
          {aboutStats.map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-0 flex-1 flex-col items-start justify-center"
            >
              <dt className="w-full text-[32px] leading-[1.1] text-black md:text-[48px] lg:text-[64px]">
                {stat.value}
              </dt>
              <dd className="w-full text-base leading-[1.5] text-gray-700 md:text-[20px]">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

type ContentBlock = (typeof aboutContentBlocks)[number];

type ContentBlockSectionProps = {
  block: ContentBlock;
  imageSide: "left" | "right";
};

function ContentBlockSection({ block, imageSide }: ContentBlockSectionProps) {
  const isImageLeft = imageSide === "left";

  return (
    <section
      aria-labelledby={`about-block-${imageSide}`}
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="grid min-w-0 w-full max-w-[1280px] items-center lg:grid-cols-2">
        {isImageLeft ? <DesktopBlockImage block={block} /> : null}

        <div
          className={[
            "flex min-w-0 flex-col gap-2",
            isImageLeft ? "lg:pl-8" : "lg:pr-8",
          ].join(" ")}
        >
          <h2
            id={`about-block-${imageSide}`}
            className="w-full break-words text-[24px] font-bold leading-[1.1] text-primary md:text-[40px]"
          >
            {block.title}
          </h2>
          <div
            className={[
              "w-full text-[13px] leading-[1.45] text-gray-500 md:leading-[1.5]",
              isImageLeft ? "md:text-[15.5px] lg:text-base" : "md:text-base",
            ].join(" ")}
          >
            <ParagraphStack
              paragraphs={block.paragraphs}
              groups={block.paragraphGroups}
            />
          </div>
        </div>

        {!isImageLeft ? <DesktopBlockImage block={block} /> : null}
      </div>
    </section>
  );
}

function DesktopBlockImage({ block }: { block: ContentBlock }) {
  return (
    <div className="relative hidden aspect-[550/600] min-w-0 overflow-hidden rounded-2xl lg:block">
      <Image
        src={block.image}
        alt={block.imageAlt}
        fill
        sizes="640px"
        className="object-cover"
      />
    </div>
  );
}

function FinalCtaSection() {
  return (
    <section
      id="contato"
      aria-labelledby="about-final-cta-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="relative flex h-[345px] min-w-0 w-full max-w-[1280px] items-center justify-center overflow-hidden rounded-[32px] px-4 py-8 md:h-[347px] md:px-8 md:py-10 lg:h-[320px]">
        <Image
          src={aboutFinalCta.background}
          alt=""
          fill
          sizes="1280px"
          className="object-cover"
        />
        <div className="relative z-10 flex w-full max-w-[656px] flex-col items-center justify-center gap-6 text-center text-white">
          <div className="flex w-full flex-col items-center gap-2">
            <h2
              id="about-final-cta-title"
              className="w-full break-words text-[32px] font-bold leading-[1.1] md:text-5xl"
            >
              {aboutFinalCta.title}
            </h2>
            <p className="text-base leading-[1.5] md:text-lg">
              {aboutFinalCta.description}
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

function ParagraphStack({
  paragraphs,
  groups,
}: {
  paragraphs: readonly string[];
  groups?: readonly (readonly string[])[];
}) {
  const paragraphGroups = groups ?? paragraphs.map((paragraph) => [paragraph]);

  return (
    <div className="space-y-[1.5em]">
      {paragraphGroups.map((group) => (
        <div key={group.join("|")}>
          {group.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ))}
    </div>
  );
}
