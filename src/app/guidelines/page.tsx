import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/layout/DocPage";
import { ListingRequirements } from "@/components/submit/ListingRequirements";
import { feedAlternates, listingIssueUrl, sharedOpenGraph } from "@/lib/site";
import { route } from "@/routes.generated";

const description =
  "What a project needs to be listed here, such as an open source licence and a contributing guide, and what's good to have.";

export const metadata: Metadata = {
  title: "What can be listed",
  description,
  alternates: { canonical: route("guidelines"), ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: route("guidelines"),
    title: "What can be listed",
    description,
  },
};

const sections = [
  {
    id: "requirements",
    label: "Requirements",
    content: (
      <>
        <div className="mb-4 rounded-4xl border border-border bg-card p-6 corner-squircle [&_li]:mt-0! [&_ul]:mb-0! [&_ul]:list-none! [&_ul]:pl-0!">
          <ListingRequirements />
        </div>
        <p>
          The site owner decides case by case. A project that&apos;s missing
          something from &quot;Good to have&quot; can still be listed.
        </p>
      </>
    ),
  },
  {
    id: "small-projects",
    label: "Small projects only",
    heading: "Small projects only",
    content: (
      <>
        <p>
          This site is for small, lesser-known projects. Large, well-known
          projects (for example programming languages, major frameworks, or
          projects run by big companies or foundations) aren&apos;t listed,
          because they already get plenty of attention.
        </p>
        <p>
          The site owner decides case by case, using under 500 stars as a rough
          guide rather than a hard rule. The guide is checked when a project is
          listed: a listed project that grows past 500 stars stays listed.
        </p>
      </>
    ),
  },
  {
    id: "how-to-submit",
    label: "How to submit",
    heading: "How to submit",
    content: (
      <p>
        Use the{" "}
        <Link className="link" href={route("projects.submit")}>
          Submit a project
        </Link>{" "}
        page. You don&apos;t have to be the maintainer, but if you&apos;re not,
        please check with them first if you can. The site owner reviews each
        submission and adds the ones that meet these guidelines. Not every
        submission is listed, and there&apos;s no reply for ones that
        aren&apos;t. The site owner may shorten or tidy a description before
        listing it, and may tidy the topics too.
      </p>
    ),
  },
  {
    id: "changes",
    label: "Changes and reporting",
    heading: "Changes, removal and reporting",
    content: (
      <>
        <p>
          Maintainers can ask for their listing to be changed or removed,
          including a change to its description, by{" "}
          <a className="link" href={listingIssueUrl}>
            opening a GitHub issue
          </a>
          , saying which project and what should change.
        </p>
        <p>
          Anyone can report a project that breaks these rules by{" "}
          <a className="link" href={listingIssueUrl}>
            opening a GitHub issue
          </a>
          , saying which project and which rule it breaks.
        </p>
      </>
    ),
  },
  {
    id: "broken-rules",
    label: "Breaking the rules",
    heading: "If a project breaks these rules",
    content: (
      <p>
        It is removed from the site. Its maintainer can{" "}
        <a className="link" href={listingIssueUrl}>
          open a GitHub issue
        </a>{" "}
        to ask what happened and what would need to change before it can be
        listed again.
      </p>
    ),
  },
  {
    id: "endorsement",
    label: "Not an endorsement",
    heading: "Not an endorsement",
    content: (
      <p>
        Being listed doesn&apos;t mean the site endorses a project. Read a
        project&apos;s own Code of Conduct and contributing guide before taking
        part.
      </p>
    ),
  },
];

export default function Guidelines() {
  return (
    <DocPage
      title="What can be listed"
      intro={
        <p>
          Anyone can submit an open source project. These rules keep the site
          useful for the people looking for a project to help with.
        </p>
      }
      sections={sections}
    />
  );
}
