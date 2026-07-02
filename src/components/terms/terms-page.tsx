import { termsIntro, termsSections, termsUpdatedAt } from "@/data/terms";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const termsUrl = `${siteConfig.url}/termos-de-uso`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${termsUrl}#webpage`,
      url: termsUrl,
      name: "Termos de uso | Netuno",
      description:
        "Termos de uso do site e dos serviços digitais oferecidos pela Netuno.",
      inLanguage: "pt-BR",
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#organization`,
      },
      dateModified: "2026-06",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${termsUrl}#breadcrumb`,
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
          name: "Termos de uso",
          item: termsUrl,
        },
      ],
    },
  ],
};

export function TermsPage() {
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
        <TermsContent />
      </main>

      <SiteFooter />
    </div>
  );
}

function HeroSection() {
  return (
    <section
      aria-labelledby="terms-title"
      className="flex w-full justify-center bg-white px-4 pb-8 pt-4 md:px-16 md:pb-16 md:pt-12"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <h1
          id="terms-title"
          className="w-full break-words text-center text-[32px] font-bold leading-[1.1] text-primary md:text-5xl lg:text-[96px]"
        >
          Termos de uso
        </h1>
      </div>
    </section>
  );
}

function TermsContent() {
  return (
    <section
      aria-labelledby="terms-content-title"
      className="flex w-full justify-center bg-white px-4 pb-8 md:px-16 md:pb-16"
    >
      <h2 id="terms-content-title" className="sr-only">
        Conteúdo dos termos de uso
      </h2>

      <article className="w-full max-w-[328px] text-sm font-normal leading-[1.482] text-gray-500 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:max-w-[640px] lg:max-w-[800px]">
        <p>
          <strong className="font-bold text-gray-500">
            Última atualização:{" "}
          </strong>
          {termsUpdatedAt}
        </p>

        <div className="mt-[1.5em] space-y-0">
          {termsIntro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-[1.5em] space-y-[1.5em]">
          {termsSections.map((section, index) => {
            const headingId = `terms-section-${index + 1}`;

            return (
              <section key={section.title} aria-labelledby={headingId}>
                <h3 id={headingId} className="font-bold text-gray-500">
                {section.title}
                </h3>

                <div className="mt-[1.5em]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {"list" in section ? (
                    <ul className="list-disc pl-[21px]">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}

                  {"afterList" in section
                    ? section.afterList.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))
                    : null}
                </div>
              </section>
            );
          })}
        </div>
      </article>
    </section>
  );
}
