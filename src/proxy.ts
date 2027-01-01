import { type NextRequest, NextResponse } from "next/server";
import { getProjectBySlug } from "@/lib/projects";

const NOT_FOUND_PATH = "/project-not-found";

/** Static pages under /projects that must not be treated as project slugs. */
const STATIC_SEGMENTS: ReadonlySet<string> = new Set(["submit"]);

/** Returns the decoded slug from /projects/:slug, or null if it is malformed. */
function getSlug(pathname: string): string | null {
  const segment = pathname.split("/")[2];

  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}

/**
 * Serves the "project not found" page for unknown project slugs.
 *
 * This runs before rendering because, with Cache Components, the project page
 * sends a 200 status before it knows that the project is missing.
 */
export function proxy(request: NextRequest) {
  const slug = getSlug(request.nextUrl.pathname);
  const isKnownRoute =
    slug !== null &&
    (STATIC_SEGMENTS.has(slug) || Boolean(getProjectBySlug(slug)));

  if (isKnownRoute) {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
}

export const config = {
  matcher: "/projects/:slug",
};
