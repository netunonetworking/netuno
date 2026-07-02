import Image from "next/image";

type StartProjectBandProps = {
  headingId: string;
  title: string;
  avatars: readonly {
    src: string;
    alt: string;
  }[];
  arrow: string;
  className?: string;
};

export function StartProjectBand({
  headingId,
  title,
  avatars,
  arrow,
  className = "",
}: StartProjectBandProps) {
  return (
    <section
      aria-labelledby={headingId}
      className={[
        "flex w-full justify-center bg-[#f5f5f4] px-4 py-8 md:p-16",
        className,
      ].join(" ")}
    >
      <div className="flex min-w-0 w-full max-w-[1280px] flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id={headingId}
          className="w-full max-w-[544px] break-words text-[32px] font-bold uppercase leading-[1.1] text-black md:text-[64px]"
        >
          {title}
        </h2>

        <div className="flex w-full items-end gap-2 lg:w-auto">
          <div className="flex items-center">
            {avatars.map((avatar) => (
              <div
                key={avatar.src}
                className="relative mr-[-40px] size-[88px] overflow-hidden rounded-full border border-gray-300 bg-white last:mr-0 md:size-[102px]"
              >
                <Image
                  src={avatar.src}
                  alt={avatar.alt}
                  fill
                  sizes="102px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <Image
            src={arrow}
            alt=""
            aria-hidden="true"
            width={88}
            height={88}
            className="size-[88px] shrink-0"
          />
        </div>
      </div>
    </section>
  );
}
