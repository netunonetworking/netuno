"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { assetPath, portfolioProjects } from "@/data/home";
import { siteConfig } from "@/lib/site";

const cardGap = 16;

export function PortfolioCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveIndex = useCallback(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-carousel-card]");

    if (!track || !card) {
      return;
    }

    const step = card.offsetWidth + cardGap;
    setActiveIndex(Math.round(track.scrollLeft / step));
  }, []);

  const moveCarousel = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      const card = track?.querySelector<HTMLElement>("[data-carousel-card]");

      if (!track || !card) {
        return;
      }

      const step = card.offsetWidth + cardGap;
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      const isAtStart = track.scrollLeft <= 2;
      const isAtEnd = track.scrollLeft >= maxScrollLeft - 2;
      const nextLeft =
        direction > 0 && isAtEnd
          ? 0
          : direction < 0 && isAtStart
            ? maxScrollLeft
            : track.scrollLeft + step * direction;

      track.scrollTo({
        left: nextLeft,
        behavior: "smooth",
      });

      window.setTimeout(updateActiveIndex, 350);
    },
    [updateActiveIndex],
  );

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    updateActiveIndex();
    track.addEventListener("scroll", updateActiveIndex, { passive: true });

    return () => {
      track.removeEventListener("scroll", updateActiveIndex);
    };
  }, [updateActiveIndex]);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div
        id="portfolio-carousel-track"
        ref={trackRef}
        role="list"
        aria-label="Projetos desenvolvidos pela Netuno"
        className="hide-scrollbar flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth"
      >
        {portfolioProjects.map((project) => (
          <article
            key={project.title}
            role="listitem"
            data-carousel-card
            className="flex h-[468px] w-[288px] shrink-0 snap-start flex-col items-start overflow-hidden rounded-2xl border border-gray-300 bg-white p-4 md:h-[441px] md:w-[364px]"
          >
            <div className="relative h-[248px] w-full shrink-0 overflow-hidden rounded-2xl">
              <Image
                src={project.image}
                alt={`Projeto ${project.title} desenvolvido pela Netuno`}
                fill
                sizes="(min-width: 768px) 332px, 256px"
                className="object-cover"
              />
            </div>
            <div className="flex w-full min-w-0 flex-1 flex-col items-start pt-4">
              <h3 className="w-full break-words text-[32px] font-semibold leading-[1.1] text-black">
                {project.title}
              </h3>
              <p className="portfolio-card-description mt-2 h-[81px] w-full text-lg leading-[1.5] text-gray-500 md:h-[54px]">
                {project.description}
              </p>
              <Link
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Quero um projeto como ${project.title}`}
                className="mt-2 inline-flex max-h-10 min-h-10 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-300 bg-white p-[9px] text-sm font-medium leading-[1.5] text-gray-900 shadow-[0_1px_1px_rgba(0,0,0,0.16)] transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="truncate">Quero um projeto como esse</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Ver projeto anterior"
          aria-controls="portfolio-carousel-track"
          onClick={() => moveCarousel(-1)}
          className="grid size-8 place-items-center rounded-full border border-gray-300 bg-white text-gray-900 shadow-[0_1px_1px_rgba(0,0,0,0.16)] transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Image
            src={assetPath("carousel-arrow-left.svg")}
            alt=""
            aria-hidden="true"
            width={16}
            height={16}
            className="size-4"
          />
        </button>
        <button
          type="button"
          aria-label="Ver próximo projeto"
          aria-controls="portfolio-carousel-track"
          onClick={() => moveCarousel(1)}
          className="grid size-8 place-items-center rounded-full border border-gray-300 bg-white text-gray-900 shadow-[0_1px_1px_rgba(0,0,0,0.16)] transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Image
            src={assetPath("carousel-arrow-right.svg")}
            alt=""
            aria-hidden="true"
            width={16}
            height={16}
            className="size-4"
          />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        Projeto {activeIndex + 1} de {portfolioProjects.length}
      </p>
    </div>
  );
}
