import type { MetadataRoute } from "next";
import { getProjectPath, getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";
import { route } from "@/routes.generated";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}${route("home")}` },
    { url: `${siteUrl}${route("projects")}` },
    { url: `${siteUrl}${route("guidelines")}` },
    { url: `${siteUrl}${route("faq")}` },
    { url: `${siteUrl}${route("first-pr")}` },
    { url: `${siteUrl}${route("projects.submit")}` },
    { url: `${siteUrl}${route("privacy")}` },
    ...getProjects().map((project) => ({
      url: `${siteUrl}${getProjectPath(project)}`,
      lastModified: project.addedOn,
    })),
  ];
}
