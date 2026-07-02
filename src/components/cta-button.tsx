import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";

type CtaButtonProps = {
  children: ReactNode;
  href?: string;
  tone?: "primary" | "secondary";
  className?: string;
};

export function CtaButton({
  children,
  href = siteConfig.whatsappUrl,
  tone = "primary",
  className = "",
}: CtaButtonProps) {
  const isPrimary = tone === "primary";
  const isExternal = href.startsWith("http");

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={[
        "inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-lg border px-[15px] py-[9px] text-sm font-medium leading-[1.5] shadow-[inset_0_2px_0_rgba(255,255,255,0.15)] transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        isPrimary
          ? "border-primary bg-primary text-white hover:bg-[#0f0fe8] focus-visible:ring-primary"
          : "border-gray-300 bg-white text-gray-900 shadow-[0_1px_1px_rgba(0,0,0,0.16)] hover:bg-gray-50 focus-visible:ring-primary",
        className,
      ].join(" ")}
    >
      <Image
        src={
          isPrimary
            ? "/assets/figma/button-icon-white.svg"
            : "/assets/figma/button-icon-dark.svg"
        }
        alt=""
        aria-hidden="true"
        width={16}
        height={16}
        className="size-4"
      />
      <span>{children}</span>
    </Link>
  );
}
