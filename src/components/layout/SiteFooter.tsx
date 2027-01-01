import { cacheLife } from "next/cache";
import Link from "next/link";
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
  { href: "/faq#support", label: "Sponsor" },
  // Keep this link here until it moves to the navbar in #177.
  { href: "/guidelines", label: "What can be listed" },
] as const;

const linkClassName =
  "inline-flex min-h-11 max-w-full items-center rounded text-surface-foreground underline-offset-4 transition-colors hover:text-surface-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none";

async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className="mt-auto border-t border-surface-border bg-surface py-8 text-sm text-surface-muted">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6 text-center">
        <nav
          aria-label="Footer"
          className="w-full border-t border-surface-border pt-2"
        >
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

        <p className="mt-1 flex w-full flex-wrap items-center justify-center gap-x-3 border-t border-surface-border pt-2 text-surface-muted">
          <span>
            © {year} The {siteName} contributors
          </span>
          <span aria-hidden="true" className="max-lg:hidden">
            ·
          </span>
          <span>
            Made by{" "}
            <a href={maintainerUrl} className={linkClassName}>
              hannahro15
            </a>
          </span>
          <span aria-hidden="true" className="max-lg:hidden">
            ·
          </span>
          <a
            href={`${repoUrl}/blob/main/LICENSE`}
            className={`${linkClassName} underline`}
          >
            MIT License
          </a>
          <span aria-hidden="true" className="max-lg:hidden">
            ·
          </span>
          <Link href="/privacy" className={linkClassName}>
            Privacy policy
          </Link>
        </p>
      </div>
    </footer>
  );
}
