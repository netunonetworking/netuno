import Image from "next/image";
import { assetPath, processSteps } from "@/data/home";
import { CtaButton } from "@/components/cta-button";

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-title"
      className="flex w-full justify-center bg-white px-4 py-8 md:p-16"
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-center">
        <div className="flex w-full flex-col items-center gap-2 pb-6 text-center md:pb-8">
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
