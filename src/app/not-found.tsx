import type { Metadata } from "next";
import { NotFoundPage } from "@/components/not-found/not-found-page";
import { notFoundSeo } from "@/lib/seo";

export const metadata: Metadata = {
  title: notFoundSeo.title,
  description: notFoundSeo.description,
};

export default function NotFound() {
  return <NotFoundPage />;
}
