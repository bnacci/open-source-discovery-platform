import type { Metadata } from "next";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { route } from "@/routes.generated";
import { ogImageSize } from "@/lib/og";
import {
  getProjectBySlug,
  getProjectPath,
  getProjectSearchDescription,
  getProjects,
} from "@/lib/projects";
import { feedAlternates, openGraphWithoutImage, siteName } from "@/lib/site";

export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }

  const path = getProjectPath(project);
  // Absolute, so the layout doesn't add the site name and push the longest
  // title past what search results show. The page's h1 stays the name alone.
  const title = `Contribute to ${project.name}`;
  const description = getProjectSearchDescription(project);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, ...feedAlternates },
    openGraph: {
      ...openGraphWithoutImage,
      url: path,
      title,
      description,
      // Point at this segment's opengraph-image file by address, so the alt
      // text can name the project while the image is still made at build time.
      images: {
        url: route("projects.$slug.opengraph-image", { slug }),
        ...ogImageSize,
        alt: `${project.name}, listed on ${siteName}`,
      },
    },
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <div className="page text-left">
      <ProjectDetails params={params} />
    </div>
  );
}
