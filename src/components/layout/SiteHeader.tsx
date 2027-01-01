"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks } from "@/components/layout/NavLinks";
import { navLinks, repoUrl, siteName, siteNameShort } from "@/lib/site";
import { route } from "@/routes.generated";
import { Logo } from "../Logo";

const focusClassName =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const linkClassName = `${focusClassName} rounded-full px-3.5 py-2 text-sm font-medium transition-colors motion-reduce:transition-none aria-[current=page]:font-semibold aria-[current=true]:font-semibold`;

/** --surface-accent only has enough contrast on top of --surface. */
const surfaceLinkClassName =
  "hover:bg-surface-foreground/10 aria-[current=page]:bg-surface-foreground/10 aria-[current=page]:text-surface-accent aria-[current=true]:bg-surface-foreground/10 aria-[current=true]:text-surface-accent";

/** Used while the homepage header is transparent, over the page colour. */
const pageLinkClassName =
  "hover:bg-primary/10 aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary aria-[current=true]:bg-primary/10 aria-[current=true]:text-primary";

/** The full-screen menu sits on the card colour, not on the surface colour. */
const mobileLinkClassName = `${focusClassName} transition-colors hover:bg-primary/10 aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary aria-[current=true]:bg-primary/10 aria-[current=true]:text-primary motion-reduce:transition-none`;

/** Shown as a button on desktop, so it's hidden from the desktop link list. */
const SUBMIT_PATH = route("projects.submit");

/** Distance in pixels before the homepage header changes its background. */
const SCROLL_THRESHOLD = 16;

/**
 * Displays the main site navigation.
 *
 * The header remains fixed and transparent at the top of the homepage,
 * adopting the surface colours when the user scrolls.
 *
 * On all other pages, the header remains sticky with a solid background.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [hasScrolled, setHasScrolled] = useState(false);

  /* Only observe scrolling when the homepage requires a background change. */
  useEffect(() => {
    if (!isHome) return;

    function handleScroll() {
      setHasScrolled(window.scrollY > SCROLL_THRESHOLD);
    }

    /* Restore the correct appearance when revisiting a scrolled page. */
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHome]);

  /* Keep the surface colours visible across all internal pages. */
  const showBackground = !isHome || hasScrolled;

  const headerClassName = [
    "top-0 inset-x-0 z-50 w-full px-6 py-3 md:px-6 md:py-4",
    isHome ? "fixed" : "sticky",
  ].join(" ");

  const containerClassName = [
    "container mx-auto max-w-6xl rounded-4xl corner-squircle border px-3 py-2",
    "transition-[background-color,border-color,box-shadow,color] duration-300 ease-in-out motion-reduce:transition-none",
    showBackground
      ? "border-surface-border bg-surface/85 text-surface-foreground shadow-lg backdrop-blur-md"
      : "border-transparent bg-transparent text-foreground",
  ].join(" ");

  const desktopLinkClassName = `${linkClassName} ${
    showBackground ? surfaceLinkClassName : pageLinkClassName
  }`;

  return (
    <header className={headerClassName}>
      <div className={containerClassName}>
        {/* Allow keyboard users to bypass the main navigation. */}
        <a
          href="#main"
          className={`${focusClassName} sr-only rounded bg-surface font-medium text-surface-foreground focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2`}
        >
          Skip to main content
        </a>

        <div className="mx-auto flex min-h-11 w-full items-center justify-between gap-3 px-2 md:grid md:grid-cols-[1fr_auto_1fr] max-md:noscript:flex-wrap max-md:noscript:gap-y-3 md:noscript:flex">
          {/* Site identity and navigation back to the homepage. */}
          <Link
            className={`${focusClassName} flex min-w-0 items-center gap-2.5 rounded text-base font-bold md:text-lg`}
            href={route("home")}
          >
            <Logo
              style={
                {
                  "--logo-centre": showBackground
                    ? "var(--surface-foreground)"
                    : undefined,
                } as React.CSSProperties
              }
            />
            <span className="hidden min-w-0 wrap-anywhere xl:block">
              {siteName}
            </span>
            <span className="block min-w-0 wrap-anywhere xl:hidden">
              {siteNameShort}
            </span>
          </Link>

          {/* Desktop navigation with a fallback for disabled JavaScript. */}
          <nav
            aria-label="Main"
            className="hidden items-center gap-1 md:flex noscript:flex max-md:noscript:w-full max-md:noscript:flex-wrap"
          >
            {/* Reading the URL requires Suspense so routes can still be
                pre-rendered with Cache Components. */}
            <Suspense
              fallback={navLinks.map(({ href, label }) => (
                <Link key={href} className={desktopLinkClassName} href={href}>
                  {label}
                </Link>
              ))}
            >
              <NavLinks linkClassName={desktopLinkClassName} />
            </Suspense>
          </nav>

          {/* Secondary actions on larger screens. */}
          <div className="hidden items-center justify-end gap-2 md:flex">
            <a href={repoUrl} className={desktopLinkClassName}>
              GitHub
            </a>
            <Link
              href={SUBMIT_PATH}
              aria-current={pathname === SUBMIT_PATH ? "page" : undefined}
              className={`${focusClassName} rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 motion-reduce:transition-none ${
                showBackground
                  ? "bg-surface-accent text-surface"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              Submit a project
            </Link>
          </div>

          {/* Collapsible navigation for smaller screens. */}
          <MobileMenu
            linkClassName={mobileLinkClassName}
            showBackground={showBackground}
          />
        </div>
      </div>
    </header>
  );
}
