import type { Metadata } from "next";
import { AboutPage } from "@/components/about/about-page";
import { metadataForPath } from "@/lib/metadata";

export const metadata: Metadata = metadataForPath("/sobre");

export default function Page() {
  return <AboutPage />;
}
