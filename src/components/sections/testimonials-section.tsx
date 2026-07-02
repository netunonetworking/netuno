import Image from "next/image";
import { assetPath, testimonialCards } from "@/data/home";

export function TestimonialsSection() {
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

function SmallTestimonial({ card }: SmallTestimonialProps) {
  return (
    <article className="flex h-[226px] w-full flex-col justify-center rounded-2xl bg-white p-8">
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

function StackedTestimonial({
  card,
}: {
  card: (typeof testimonialCards)[number];
}) {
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
