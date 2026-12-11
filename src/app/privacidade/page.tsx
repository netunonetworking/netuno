import type { Metadata } from "next";
import { PrivacyPage } from "@/components/legal/privacy-page";
import { metadataForPath } from "@/lib/metadata";

export const metadata: Metadata = metadataForPath("/privacidade");

export default function Page() {
  return <PrivacyPage />;
}
