import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetailRoute } from "@/components/solutions/solution-detail-route";
import { getSolutionBySlug, solutions } from "@/data/solutions";
import { metadataForPath } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solucoes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return metadataForPath(`/solucoes/${slug}`);
}

export default async function Page({ params }: PageProps<"/solucoes/[slug]">) {
  const { slug } = await params;
  if (!getSolutionBySlug(slug)) notFound();
  return <SolutionDetailRoute slug={slug} />;
}
