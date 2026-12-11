import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/contact-page";
import { metadataForPath } from "@/lib/metadata";

export const metadata: Metadata = metadataForPath("/contato");

export default function Page() {
  return <ContactPage />;
}
