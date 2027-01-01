import { getProjectPath, getProjects } from "@/lib/projects";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import { route } from "@/routes.generated";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const listed = getProjects().slice(0, 20);
  const lastBuildDate = listed[0]
    ? `\n    <lastBuildDate>${new Date(listed[0].addedOn).toUTCString()}</lastBuildDate>`
    : "";
  const projects = listed.map((project) => {
    const projectUrl = `${siteUrl}${getProjectPath(project)}`;
    return `<item>
        <title>${escapeXml(project.name)}</title>
        <link>${escapeXml(projectUrl)}</link>
        <guid>${escapeXml(projectUrl)}</guid>
        <description>${escapeXml(project.description)}</description>
        <pubDate>${new Date(project.addedOn).toUTCString()}</pubDate>
    </item>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteName)}</title>
    <description>${escapeXml(siteDescription)}</description>
    <link>${escapeXml(`${siteUrl}${route("home")}`)}</link>
    <atom:link href="${escapeXml(`${siteUrl}${route("feed")}`)}" rel="self" type="application/rss+xml" />
    <language>en-gb</language>${lastBuildDate}
    ${projects.join("\n")}
  </channel>
</rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
      },
    },
  );
}
