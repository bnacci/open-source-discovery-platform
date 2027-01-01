import type { Metadata } from "next";
import Link from "next/link";
import { feedAlternates, sharedOpenGraph } from "@/lib/site";
import { route } from "@/routes.generated";

const description =
  "A short step-by-step guide to making your first open source contribution, key GitHub terms, and helpful resources.";

export const metadata: Metadata = {
  title: "New to open source?",
  description,
  alternates: { canonical: route("first-pr"), ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: route("first-pr"),
    title: "New to open source?",
    description,
  },
};

const steps = [
  {
    title: "Pick a project",
    detail:
      "Choose a project that interests you and read its README, contributing guide and Code of Conduct before making any changes.",
  },
  {
    title: "Find an issue and ask to work on it",
    detail:
      "Look for an open issue labelled good first issue or help wanted, and leave a comment asking to be assigned.",
  },
  {
    title: "Wait to be assigned",
    detail:
      "Hold off on writing code until the maintainer assigns the issue to you, so two people don't duplicate the same work.",
  },
  {
    title: "Fork, branch and open a pull request",
    detail:
      "Fork the repository, create a new branch for your change, and open a pull request that links the issue when you're ready.",
  },
  {
    title: "Be patient and kind",
    detail:
      "Maintainers are often volunteers reviewing in their spare time. Expect questions or suggestions—they're a normal part of the process.",
  },
];

const terms = [
  {
    term: "Repository",
    definition:
      "The project's folder on GitHub, with its files and their history.",
  },
  {
    term: "Issue",
    definition: "A note about a bug, an idea or a job that needs doing.",
  },
  {
    term: "Fork",
    definition: "Your own copy of someone else's repository.",
  },
  {
    term: "Branch",
    definition: "A separate version of the files where you make your change.",
  },
  {
    term: "Pull request",
    definition:
      "A request to add your change to the project, which the maintainer reviews.",
  },
];

const resources = [
  {
    source: "GitHub Docs",
    title: "Contributing to a project",
    href: "https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project",
  },
  {
    source: "Open Source Guides",
    title: "How to Contribute to Open Source",
    href: "https://opensource.guide/how-to-contribute/",
  },
  {
    source: "GitHub repository",
    title: "First Contributions",
    href: "https://github.com/firstcontributions/first-contributions",
  },
];

const cardClassName =
  "rounded-4xl corner-squircle border border-border bg-card";

export default function NewToOpenSourcePage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>New to open source?</h1>
        <p className="mb-8">
          Follow these five steps to go from browsing projects to opening your
          first pull request.
        </p>
      </div>

      <div className="mx-auto max-w-5xl space-y-16">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-labelledby="steps-title">
            <h2 id="steps-title" className="mt-0 mb-5">
              How to make your first contribution
            </h2>
            <ol className={`${cardClassName} p-6 md:p-8`}>
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative flex gap-4 pb-8 last:pb-0"
                >
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-10 bottom-1 left-4.5 w-px bg-border"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary bg-primary/10 text-sm font-semibold text-primary"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 pt-1.5">
                    <h3 className="m-0 font-semibold text-heading">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 mb-0 text-muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <aside aria-labelledby="terms-title" className="lg:sticky lg:top-28">
            <h2 id="terms-title" className="mt-0 mb-5">
              Words you&apos;ll see
            </h2>
            <dl className={`${cardClassName} divide-y divide-border px-6`}>
              {terms.map(({ term, definition }) => (
                <div key={term} className="py-4">
                  <dt className="font-semibold text-heading">{term}</dt>
                  <dd className="mt-1 text-sm text-muted">{definition}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <section aria-labelledby="reading-title">
          <h2 id="reading-title" className="mt-0 mb-5">
            Further reading
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {resources.map(({ source, title, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${cardClassName} group flex h-full flex-col gap-2 p-6 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`}
                >
                  <span className="text-sm text-muted">{source}</span>
                  <span className="font-semibold text-link group-hover:underline">
                    {title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-col items-center gap-4 rounded-4xl bg-project-band px-6 py-10 text-center corner-squircle">
          <p className="m-0 text-xl font-semibold text-heading">
            Ready to find a project?
          </p>
          <Link className="btn" href={route("projects")}>
            Browse listed projects
          </Link>
        </div>
      </div>
    </div>
  );
}
