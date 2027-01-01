import { cacheLife } from "next/cache";
import Link from "next/link";
import { route } from "@/routes.generated";
import {
  contributingGuideUrl,
  goodFirstIssuesUrl,
  listingIssueUrl,
  maintainerUrl,
  repoUrl,
  siteName,
} from "@/lib/site";

const links = [
  { href: repoUrl, label: "GitHub repository" },
  { href: contributingGuideUrl, label: "Contributing guide" },
  { href: goodFirstIssuesUrl, label: "Good first issues" },
  { href: `${repoUrl}/blob/main/CODE_OF_CONDUCT.md`, label: "Code of Conduct" },
  { href: listingIssueUrl, label: "Report a listing" },
  { href: route("faq", {}, { hash: "support" }), label: "Sponsor" },
  // Keep this link here until it moves to the navbar in #177.
  { href: route("guidelines"), label: "What can be listed" },
] as const;

const linkClassName =
  "inline-flex min-h-11 max-w-full items-center rounded text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none";

/** Cache the year so the footer can be pre-rendered with Cache Components. */
async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className="footer-illustration mt-auto py-30 text-sm text-foreground">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6 text-center">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            {links.map(({ href, label }) => (
              <li key={href}>
                {href.startsWith("/") ? (
                  <Link href={href} className={linkClassName}>
                    {label}
                  </Link>
                ) : (
                  <a href={href} className={linkClassName}>
                    {label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <p className="flex flex-wrap items-center justify-center gap-x-3 text-muted">
          <span>
            © {year} The {siteName} contributors
          </span>
          <span aria-hidden="true" className="hidden lg:inline">
            ·
          </span>
          <span>
            Made by{" "}
            <a href={maintainerUrl} className={linkClassName}>
              hannahro15
            </a>
          </span>
          <span aria-hidden="true" className="hidden lg:inline">
            ·
          </span>
          <a href={`${repoUrl}/blob/main/LICENSE`} className={linkClassName}>
            MIT License
          </a>
          <span aria-hidden="true" className="hidden lg:inline">
            ·
          </span>
          <Link href={route("privacy")} className={linkClassName}>
            Privacy policy
          </Link>
          {/* Add the accessibility statement once its page is available (#57). */}
        </p>
      </div>
    </footer>
  );
}
