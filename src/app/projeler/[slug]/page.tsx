import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/config/projects";
import { ProjectDetail } from "@/components/project-detail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, image, story } = await getProject(props);
  const { title, summary: description, alt } = story.tr;
  const url = `/projeler/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: image, alt }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page(props: Props) {
  return <ProjectDetail project={await getProject(props)} />;
}
