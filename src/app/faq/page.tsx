import type { Metadata } from "next";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  contributingGuideUrl,
  feedAlternates,
  goodFirstIssuesUrl,
  listingIssueUrl,
  maintainerUrl,
  repoUrl,
  sharedOpenGraph,
} from "@/lib/site";
import { route } from "@/routes.generated";

const description =
  "Short answers to common questions about Open Source Discovery Platform, listing a project, contributing and getting in touch.";

export const metadata: Metadata = {
  title: "FAQ",
  description,
  alternates: { canonical: route("faq"), ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: route("faq"),
    title: "FAQ",
    description,
  },
};

const groups = [
  {
    id: "about",
    title: "About this site",
    questions: [
      {
        id: "what-is-this",
        question: "What is this site?",
        answer: (
          <>
            A directory that connects small open source projects with people
            looking to contribute. Read more in{" "}
            <Link
              className="link"
              href={route("home", {}, { hash: "why-this-exists" })}
            >
              Why this site exists
            </Link>{" "}
            on the home page.
          </>
        ),
      },
      {
        id: "is-it-free",
        question: "Is it free?",
        answer:
          "Yes, for contributors and for the projects listed. There are no ads or tracking.",
      },
      {
        id: "get-in-touch",
        question: "How do I get in touch?",
        answer: (
          <>
            <a className="link" href={`${repoUrl}/issues/new/choose`}>
              Open an issue in the site&apos;s GitHub repository
            </a>
            . Without a GitHub account, go to{" "}
            <a className="link" href={maintainerUrl}>
              github.com/hannahro15
            </a>
            , which links to LinkedIn.
          </>
        ),
      },
    ],
  },
  {
    id: "listing",
    title: "Listing a project",
    questions: [
      {
        id: "what-can-be-listed",
        question: "What projects can be listed?",
        answer: (
          <>
            Small, public open source projects with a licence and a contributing
            guide. See the full rules on{" "}
            <Link className="link" href={route("guidelines")}>
              What can be listed
            </Link>
            .
          </>
        ),
      },
      {
        id: "why-small",
        question: "Why only small projects?",
        answer:
          "Large, well-known projects already get plenty of attention. Under 500 stars is a rough guide, not a hard rule.",
      },
      {
        id: "are-projects-checked",
        question: "Are listed projects checked?",
        answer:
          "Yes, each one is reviewed before it’s listed. A listing isn’t an endorsement, so read a project’s own guides before you take part.",
      },
      {
        id: "how-to-list",
        question: "How do I list my project?",
        answer: (
          <>
            Send in your repository details using the{" "}
            <Link className="link" href={route("projects.submit")}>
              Submit a project
            </Link>{" "}
            page.
          </>
        ),
      },
      {
        id: "hear-back",
        question: "Will I hear back after submitting?",
        answer:
          "There isn’t a reply to every submission, but reviews usually take about a week. If your project is accepted, you’ll see it on the projects page. If it hasn’t appeared by then, it probably wasn’t accepted this time.",
      },
      {
        id: "change-listing",
        question: "How do I change, remove or report a listing?",
        answer: (
          <>
            <a className="link" href={listingIssueUrl}>
              Open a GitHub listing issue
            </a>
            , saying which project it is and what should change, or which rule
            it breaks.
          </>
        ),
      },
    ],
  },
  {
    id: "contributing",
    title: "Contributing",
    questions: [
      {
        id: "need-to-code",
        question: "Do I need to be a coder?",
        answer:
          "No. Some projects also need help with things like documentation, design, accessibility and testing.",
      },
      {
        id: "where-to-start",
        question: "I’m new to open source. Where do I start?",
        answer: (
          <>
            Read{" "}
            <Link className="link" href={route("first-pr")}>
              New to open source?
            </Link>
            , then browse the{" "}
            <Link className="link" href={route("projects")}>
              projects page
            </Link>{" "}
            and look for repositories with open <code>good first issue</code> or{" "}
            <code>help wanted</code> issues.
          </>
        ),
      },
      {
        id: "help-build",
        question: "Can I help build this site?",
        answer: (
          <>
            Yes! Read the{" "}
            <a className="link" href={contributingGuideUrl}>
              contributing guide
            </a>{" "}
            and pick one of the site&apos;s{" "}
            <a className="link" href={goodFirstIssuesUrl}>
              good first issues
            </a>
            .
          </>
        ),
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>FAQ</h1>
        <p className="mb-8">
          Quick answers about this site, listing a project and contributing.
        </p>
      </div>

      <div className="mx-auto max-w-2xl space-y-10">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`${group.id}-title`}>
            <h2 id={`${group.id}-title`} className="mt-0 mb-3 text-xl">
              {group.title}
            </h2>
            <Accordion
              multiple
              keepMounted
              className="border border-border bg-card"
            >
              {group.questions.map(({ id, question, answer }) => (
                <AccordionItem key={id} value={id} className="border-border">
                  <AccordionTrigger className="items-center gap-4 rounded-none px-5 py-4 text-base font-semibold text-heading transition-colors hover:bg-(--chip-background)/50 hover:no-underline focus-visible:border-focus focus-visible:ring-(--focus)/50 focus-visible:ring-inset **:data-[slot=accordion-trigger-icon]:size-7 **:data-[slot=accordion-trigger-icon]:rounded-full **:data-[slot=accordion-trigger-icon]:bg-chip-background **:data-[slot=accordion-trigger-icon]:p-1.5 **:data-[slot=accordion-trigger-icon]:text-chip-foreground aria-expanded:**:data-[slot=accordion-trigger-icon]:bg-primary aria-expanded:**:data-[slot=accordion-trigger-icon]:text-primary-foreground">
                    {question}
                  </AccordionTrigger>
                  <AccordionContent className="px-5 pb-5 text-base text-muted">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        ))}
      </div>

      <section
        id="support"
        className="mx-auto mt-12 max-w-2xl rounded-4xl border border-border bg-card p-6 corner-squircle"
      >
        <h2 className="mt-0 text-xl">
          Support hannahro15&apos;s open source work
        </h2>
        <p className="mb-3">
          Open Source Discovery Platform is free, with no ads or tracking, and
          run by one person in their spare time. If it&apos;s helped you, you
          can sponsor hannahro15 on GitHub. Sponsorship is shared across all of
          hannahro15&apos;s open source projects, not just this one.
        </p>
        <p className="mb-4">
          Sponsoring doesn&apos;t affect which projects are listed.
        </p>
        <a className="btn" href="https://github.com/sponsors/hannahro15">
          Sponsor hannahro15
        </a>
      </section>
    </div>
  );
}
