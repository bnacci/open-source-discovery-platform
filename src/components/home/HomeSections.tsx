"use client";

import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Button } from "@/components/shared/Button";
import { useReveal } from "@/hooks/use-reveal";
import type { LatestIssue } from "@/lib/github";
import { route } from "@/routes.generated";
import { headingClassName, LatestIssues } from "../LatestIssues";

const guides = [
  {
    title: "Looking to contribute",
    summary: "Find a project and make your first contribution.",
    steps: [
      "Browse the projects.",
      "Pick one that fits you.",
      "Find a good first issue and ask to be assigned.",
    ],
    action: { href: route("projects"), label: "Browse projects" },
    isPrimary: true,
    showBeginnerLink: true,
  },
  {
    title: "Have a project?",
    summary: "Put it in front of people who want to help.",
    steps: [
      "Submit it with a short description.",
      "It's reviewed.",
      "It's listed on the projects page.",
    ],
    action: { href: route("projects.submit"), label: "Submit a project" },
    isPrimary: false,
    showBeginnerLink: false,
  },
] as const;

const problems = [
  {
    title: "Small projects get overlooked",
    text: "Small open source projects often struggle to get noticed, because the big, popular ones take most of the attention.",
  },
  {
    title: "Newcomers don’t know where to begin",
    text: "At the same time, people who want to start contributing often don’t know where to begin.",
  },
];

const cardClassName =
  "rounded-4xl corner-squircle border border-border bg-card p-5 sm:p-7";

const delay = (step: number) => ({ "--step": step }) as CSSProperties;

function Reveal({
  children,
  ...props
}: ComponentProps<"section"> & { children: ReactNode }) {
  const { ref, state } = useReveal();

  return (
    <section {...props} ref={ref} data-state={state}>
      {children}
    </section>
  );
}

function Flag({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`hw-flag ${className}`}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="1" width="1" height="10" />
      <path d="M3 1h5v1h2v4H8V5H6v1H3z" />
    </svg>
  );
}

type HomeSectionsProps = {
  issues: readonly LatestIssue[];
  projectCount: number;
};

export function HomeSections({ issues, projectCount }: HomeSectionsProps) {
  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-20 px-6 py-16 wrap-anywhere text-foreground md:gap-28 lg:px-0">
      <Reveal aria-labelledby="how-it-works">
        <h2 id="how-it-works" className={`${headingClassName} hw-rise`}>
          How it works
        </h2>
        <p className="hw-rise mt-2 text-center text-muted">
          Two paths that meet in the same place
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {guides.map(
            ({
              title,
              summary,
              steps,
              action,
              isPrimary,
              showBeginnerLink,
            }) => (
              <div
                key={title}
                className={`${cardClassName} hw-lift flex min-w-0 flex-col`}
              >
                <h3 className="text-xl font-semibold text-heading">{title}</h3>
                <p className="mt-1 text-muted">{summary}</p>

                {/* Preserve list semantics when the native markers are hidden. */}
                <ol role="list" className="my-7 list-none">
                  {steps.map((step, index) => {
                    const isLast = index === steps.length - 1;

                    return (
                      <li
                        key={step}
                        style={delay(index)}
                        className={`relative flex gap-4 ${isLast ? "" : "pb-8"}`}
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="hw-trail absolute top-11 bottom-1 left-4.75 w-0.5 text-primary"
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className={`hw-node grid size-10 shrink-0 place-items-center rounded-full border-2 border-primary font-semibold ${
                            isLast
                              ? "bg-primary text-primary-foreground"
                              : "text-primary"
                          }`}
                        >
                          {isLast ? <Flag /> : index + 1}
                        </span>
                        <span className="hw-label min-w-0 pt-2">{step}</span>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                  <Button
                    isLink
                    href={action.href}
                    variant="outline"
                    className={`w-full sm:w-auto ${
                      isPrimary
                        ? "border-primary bg-primary text-primary-foreground hover:bg-primary-hover"
                        : ""
                    }`}
                  >
                    {action.label}
                  </Button>
                  {showBeginnerLink && (
                    <Link href={route("first-pr")} className="link text-sm">
                      New to open source?
                    </Link>
                  )}
                </div>
              </div>
            ),
          )}
        </div>
      </Reveal>

      <Reveal
        id="why-this-exists"
        aria-labelledby="why-heading"
        className="scroll-mt-28 text-center"
      >
        <h2 id="why-heading" className={`${headingClassName} hw-rise`}>
          Why this site exists
        </h2>

        <div className="mt-10 grid gap-6 text-left md:grid-cols-2">
          {problems.map(({ title, text }, index) => (
            <div
              key={title}
              style={delay(index + 1)}
              className={`${cardClassName} hw-rise`}
            >
              <h3 className="text-lg font-semibold text-heading">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>

        {/* Joins both problems into the answer below. */}
        <div
          aria-hidden="true"
          className="mx-[calc(25%-0.375rem)] hidden h-6 rounded-b-2xl border-x-2 border-b-2 border-primary md:block"
        />
        <span
          aria-hidden="true"
          className="hw-flow mx-auto block h-12 w-0.5 text-primary md:h-8"
        />

        <div
          style={delay(3)}
          className="hw-rise mx-auto max-w-2xl rounded-4xl border-2 border-primary bg-primary/10 p-6 corner-squircle"
        >
          <p className="text-lg leading-relaxed text-heading">
            This site brings the two together, so small projects find
            contributors and newcomers find somewhere friendly to start.
          </p>
        </div>
        <p className="mt-5 text-sm">
          <a href={route("feed")} className="link">
            Follow new projects with RSS
          </a>
        </p>
      </Reveal>

      <LatestIssues issues={issues} projectCount={projectCount} />

      <Reveal aria-labelledby="submit-heading" className="text-center">
        <div className="hw-rise flex flex-col items-center gap-6 rounded-4xl border border-border bg-linear-to-br from-card via-card to-primary/20 px-6 py-10 corner-squircle md:flex-row md:px-10 md:text-left">
          <Flag className="size-12 shrink-0 text-primary" />
          <div className="min-w-0 md:flex-1">
            <h2
              id="submit-heading"
              className="text-2xl font-semibold text-heading"
            >
              Have a small project that needs help?
            </h2>
            <p className="mt-2 text-muted">
              Submit it with a short description.
            </p>
          </div>
          <Button
            isLink
            href={route("projects.submit")}
            variant="outline"
            className="w-full shrink-0 sm:w-auto"
          >
            Submit a project
          </Button>
        </div>
        <p className="mt-5 text-sm text-muted">
          Got a question?{" "}
          <Link href={route("faq")} className="link">
            Read the FAQ
          </Link>
          .
        </p>
      </Reveal>
    </div>
  );
}
