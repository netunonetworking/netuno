import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "blue" | "white";
  className?: string;
};

export function Logo({ variant = "blue", className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Netuno - página inicial"
      className={className}
    >
      <Image
        src={`/assets/figma/logo-${variant}.svg`}
        alt="Netuno"
        width={136}
        height={32}
        className="h-8 w-[136px]"
      />
    </Link>
  );
}
