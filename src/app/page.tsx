import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";
import { metadataForPath } from "@/lib/metadata";

export const metadata: Metadata = metadataForPath("/");

export default function Page() {
  return <HomePage />;
}
