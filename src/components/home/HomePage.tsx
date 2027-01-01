import { Button } from "@/components/shared/Button";
import { route } from "@/routes.generated";
import type { LatestIssue } from "@/lib/github";
import type { Project } from "@/lib/projects";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import { JsonLd } from "../JsonLd";
import { HomeSections } from "./HomeSections";

export function HomePage({
  issues,
  projects,
}: {
  issues: LatestIssue[];
  projects: Project[];
}) {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteName,
          url: `${siteUrl}${route("home")}`,
          description: siteDescription,
        }}
      />

      {/* Hero */}
      <section className="home-illustration relative flex min-h-136 w-full items-center px-6 pt-28 pb-16">
        <div className="relative z-1 mx-auto w-full max-w-4xl text-center">
          <h1 className="mb-5 text-[min(2rem,12.5vw)] leading-tight md:text-[2.75rem]">
            Find small open source projects that need{" "}
            <span className="font-bold text-primary">contributors</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-muted md:text-xl">
            Browse small projects, pick one you like and start with a good first
            issue.
          </p>

          <div className="mt-8 flex justify-center">
            <Button
              isLink
              href={route("projects")}
              className="w-full max-w-xs sm:w-auto"
            >
              Browse projects
            </Button>
          </div>
        </div>

        <div className="absolute inset-0 size-full bg-linear-to-t from-background to-transparent"></div>
      </section>

      <div className="container mx-auto">
        <HomeSections issues={issues} projectCount={projects.length} />
      </div>
    </div>
  );
}
