import type { Metadata } from "next";
import { Suspense } from "react";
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

function ProjectDetailsSkeleton() {
  return (
    <div role="status" className="min-h-110">
      <span className="sr-only">Loading project details…</span>
      <div
        aria-hidden="true"
        className="animate-pulse motion-reduce:animate-none"
      >
        <div className="mb-6 h-5 w-52 rounded bg-border" />
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="size-16 rounded-xl bg-border" />
            <div className="h-9 w-1/2 max-w-sm rounded bg-border" />
          </div>
          <div className="mt-5 space-y-2">
            <div className="h-4 max-w-2xl rounded bg-border" />
            <div className="h-4 w-3/5 rounded bg-border" />
          </div>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="h-56 rounded-xl border border-border bg-card" />
          <div className="h-40 rounded-xl border border-border bg-card" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <div className="page text-left">
      <Suspense fallback={<ProjectDetailsSkeleton />}>
        <ProjectDetails params={params} />
      </Suspense>
    </div>
  );
}
