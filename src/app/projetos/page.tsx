import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects/projects-page";
import { metadataForPath } from "@/lib/metadata";

export const metadata: Metadata = metadataForPath("/projetos");

export default function Page() {
  return <ProjectsPage />;
}
