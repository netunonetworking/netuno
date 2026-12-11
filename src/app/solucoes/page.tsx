import type { Metadata } from "next";
import { SolutionsPage } from "@/components/solutions/solutions-page";
import { metadataForPath } from "@/lib/metadata";

export const metadata: Metadata = metadataForPath("/solucoes");

export default function Page() {
  return <SolutionsPage />;
}
