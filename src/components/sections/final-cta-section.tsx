import Image from "next/image";
import { assetPath } from "@/data/home";
import { CtaButton } from "@/components/cta-button";

type FinalCtaSectionProps = {
  headingId?: string;
};

export function FinalCtaSection({
  headingId = "final-cta-title",
}: FinalCtaSectionProps) {
  return (
    <section
      id="contato"
      aria-labelledby={headingId}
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
              id={headingId}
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
