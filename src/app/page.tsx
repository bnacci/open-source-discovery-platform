import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { getLatestIssues } from "@/lib/github";
import { getProjects } from "@/lib/projects";
import { feedAlternates, sharedOpenGraph } from "@/lib/site";
import { route } from "@/routes.generated";

const title = "Open Source Discovery Platform: projects that need help";
const description =
  "Find small open source projects looking for contributors, with good first issues to start on. Browse by language, topic and the kind of help they need.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: route("home"), ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: route("home"),
    title,
    description,
  },
};

export default async function Home() {
  const projects = getProjects();
  const latestIssues = await getLatestIssues(projects);

  return <HomePage issues={latestIssues} projects={projects} />;
}
