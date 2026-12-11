"use client";

import { ScaledMockup } from "@/components/mockups/scaled-mockup";
import type { MediaTone, ProjectMediaItem } from "@/data/projects";

/** Fundo (valor de `background`) atrás do mockup, por tom. */
export const mediaToneBackgrounds: Record<MediaTone, string> = {
  brand: "radial-gradient(120% 90% at 15% 0%, #6b74ff 0%, #1d1df4 42%, #0e0e9c 100%)",
  night: "radial-gradient(120% 100% at 85% 0%, #2b2bd0 0%, #0b0b4a 48%, #070730 100%)",
  sand: "linear-gradient(165deg, #ecebe6 0%, #dcd9d1 100%)",
  mist: "linear-gradient(165deg, #f0f1ff 0%, #d7daff 100%)",
  violet: "radial-gradient(120% 90% at 85% 0%, #9b8bff 0%, #6a4dff 40%, #1d1df4 100%)",
  ink: "radial-gradient(120% 100% at 20% 0%, #2a2a3c 0%, #10101a 70%)",
};

/** Mantém URLs absolutas (`http(s):`, `data:`) e garante a `/` inicial nos caminhos locais. */
export function resolveMediaUrl(url: string): string {
  return /^(https?:|data:)/.test(url) ? url : "/" + url.replace(/^\//, "");
}

/** Posição do mockup: `center` centraliza no topo; o mockup de chat é sempre centralizado. */
export type ProjectMediaInset = "default" | "center";

export type ProjectMediaProps = {
  media: ProjectMediaItem;
  className?: string;
  inset?: ProjectMediaInset;
  /** `object-position` da imagem; tem prioridade sobre `media.pos`. */
  position?: string;
};

/** Mostra a imagem da mídia, quando existe; senão o mockup ilustrado sobre o fundo do tom. */
export function ProjectMedia({ media, className = "", inset = "default", position }: ProjectMediaProps) {
  if (media.image) {
    const objectPosition = position ?? media.pos;
    return (
      <img
        src={resolveMediaUrl(media.image)}
        alt={media.alt ?? ""}
        loading="lazy"
        className={`h-full w-full object-cover ${className}`}
        style={
          objectPosition
            ? {
                objectPosition,
              }
            : undefined
        }
      />
    );
  }

  const isCentered = inset === "center" || media.mock === "chat";
  // Nos fundos claros o mockup fica sem sombra.
  const isLightTone = media.tone === "sand" || media.tone === "mist";

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background: mediaToneBackgrounds[media.tone],
      }}
    >
      <div
        className={`absolute ${isCentered ? "left-1/2 top-[8%] w-[86%] -translate-x-1/2" : "left-[9%] top-[11%] w-[88%]"}`}
        style={{
          filter: isLightTone ? undefined : "drop-shadow(0 30px 40px rgba(0,0,0,.25))",
        }}
      >
        <ScaledMockup kind={media.mock} />
      </div>
    </div>
  );
}
