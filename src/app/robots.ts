import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { route } from "@/routes.generated";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}${route("sitemap")}`,
  };
}
