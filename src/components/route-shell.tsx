import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type RouteShellProps = {
  title: string;
  description: string;
};

export function RouteShell({ title, description }: RouteShellProps) {
  return (
    <div className="min-h-screen bg-white text-black">
      <SiteHeader />
      <main className="flex min-h-[60vh] items-center justify-center px-6 py-24 md:px-16">
        <section className="w-full max-w-[calc(100vw-48px)] text-center md:max-w-[900px]">
          <h1 className="text-[44px] font-bold leading-[1.1] text-primary md:text-[72px]">
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-[620px] text-lg leading-[1.5] text-gray-500">
            {description}
          </p>
          <Link
            href="/"
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-[#0f0fe8]"
          >
            Voltar para a Home
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
