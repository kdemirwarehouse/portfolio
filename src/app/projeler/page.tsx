import type { Metadata } from "next";
import { ProjectsClient } from "@/components/projects-client";
import { getRepos } from "@/lib/github";

export const metadata: Metadata = {
  title: "Proje arşivi",
  description: "GitHub projelerimi teknoloji, konu veya proje adıyla keşfet.",
  alternates: { canonical: "/projeler" },
  openGraph: { title: "Proje arşivi", url: "/projeler", images: ["/me-hero.jpg"] },
};

export default async function ProjectArchive() {
  return <ProjectsClient result={await getRepos()} featuredNames={[]} />;
}
