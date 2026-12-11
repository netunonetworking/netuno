import type { Metadata } from "next";
import { CookiesPage } from "@/components/legal/cookies-page";
import { metadataForPath } from "@/lib/metadata";

export const metadata: Metadata = metadataForPath("/cookies");

export default function Page() {
  return <CookiesPage />;
}
