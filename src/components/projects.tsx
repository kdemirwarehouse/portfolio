import { site } from "@/config/site";
import { getRepos } from "@/lib/github";
import { ProjectsClient } from "@/components/projects-client";

export async function Projects() {
  const result = await getRepos();
  return <ProjectsClient result={result} featuredNames={site.featuredRepos} />;
}
