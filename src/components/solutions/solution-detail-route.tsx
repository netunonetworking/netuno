"use client";

import { SolutionDetailPage } from "@/components/solutions/solution-detail-page";
import { getSolutionBySlug } from "@/data/solutions";

/** Busca a solução no cliente: os dados levam componentes e não podem vir do servidor. */
export function SolutionDetailRoute({ slug }: { slug: string }) {
  const service = getSolutionBySlug(slug);
  if (!service) return null;
  return <SolutionDetailPage service={service} key={slug} />;
}
