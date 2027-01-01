import type { Metadata } from "next";
import { DocPage } from "@/components/layout/DocPage";
import {
  feedAlternates,
  listingIssueUrl,
  maintainerUrl,
  repoUrl,
  sharedOpenGraph,
} from "@/lib/site";
import { route } from "@/routes.generated";

const description =
  "What this site collects when you visit or submit a project, why it's used, who handles it, how long it's kept and how to have it removed.";

export const metadata: Metadata = {
  title: "Privacy policy",
  description,
  alternates: { canonical: route("privacy"), ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: route("privacy"),
    title: "Privacy policy",
    description,
  },
};

const sections = [
  {
    id: "who-runs",
    label: "Who runs this site",
    heading: "Who runs this site",
    content: (
      <p>
        This site is run from the UK by{" "}
        <a className="link" href={maintainerUrl}>
          hannahro15
        </a>
        , who decides how the information described here is used. For a privacy
        question or request, use the contact links on that GitHub profile, or{" "}
        <a className="link" href={`${repoUrl}/issues/new/choose`}>
          open a GitHub issue
        </a>
        . GitHub issues are public, so please don&apos;t put private details in
        one.
      </p>
    ),
  },
  {
    id: "collected",
    label: "What is collected",
    heading: "What is collected",
    content: (
      <>
        <ul>
          <li>
            <strong>When you submit a project:</strong> the project name,
            repository link, description, topics and the kinds of help needed.
            The repository link includes the GitHub username or organisation
            that owns the project. The form service, Formspree, may also record
            technical details such as your IP address, browser type and the time
            you sent the form.
          </li>
          <li>
            <strong>When you visit the site:</strong> the hosting company
            processes basic technical data, such as your IP address, browser
            type and the pages you visit.
          </li>
          <li>
            <strong>When you get in touch:</strong> your username or name, and
            what you write. This is only used to reply and deal with your
            request. GitHub issues are public and stay on GitHub.
          </li>
        </ul>
        <p>
          Anyone can submit a project, so yours may have been sent in by someone
          else. If you maintain a listed project, you can ask for it to be
          changed or removed at any time.
        </p>
        <p>
          The form doesn&apos;t ask for your name or email address. Please
          don&apos;t include personal details in the project description.
        </p>
      </>
    ),
  },
  {
    id: "why",
    label: "Why it is used",
    heading: "Why it is used",
    content: (
      <>
        <ul>
          <li>
            <strong>Submissions</strong> are used to review projects and list
            the ones that meet the listing rules.
          </li>
          <li>
            <strong>Technical data</strong> is used to deliver the site, keep it
            secure and fix problems.
          </li>
        </ul>
        <p>
          Under UK data protection law, the lawful basis for all of this is
          legitimate interests: running a useful, safe directory of open source
          projects.
        </p>
      </>
    ),
  },
  {
    id: "public",
    label: "What is public",
    heading: "What is public",
    content: (
      <p>
        If a project is listed, its name, repository link (including the GitHub
        username or organisation in it), description, language, frameworks,
        topics, kinds of help needed and the date it was added are visible to
        everyone on this site. They are also in the site&apos;s public GitHub
        repository, where earlier versions stay in the history after a listing
        is changed or removed. The site also shows each project&apos;s licence,
        the date it was last updated and how many of its open issues invite
        contributors, which it reads from GitHub.
      </p>
    ),
  },
  {
    id: "who-else",
    label: "Who else handles it",
    heading: "Who else handles the data",
    content: (
      <>
        <ul>
          <li>
            <strong>Formspree</strong> receives form submissions and passes them
            to the site owner by email. Read{" "}
            <a
              className="link"
              href="https://formspree.io/legal/privacy-policy/"
            >
              Formspree&apos;s privacy policy
            </a>
            .
          </li>
          <li>
            <strong>Vercel</strong> hosts the site. Read{" "}
            <a className="link" href="https://vercel.com/legal/privacy-notice">
              Vercel&apos;s privacy notice
            </a>
            .
          </li>
        </ul>
        <p>
          Both may process data in the United States and other countries outside
          the UK. Their policies explain how they protect it. The site owner
          never sells your information or uses it for advertising.
        </p>
        <p>
          Links to GitHub and to listed projects take you to other sites, which
          have their own privacy policies.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    label: "How long it is kept",
    heading: "How long it is kept",
    content: (
      <ul>
        <li>
          <strong>Submissions</strong> are deleted from Formspree and from the
          site owner&apos;s email within 12 months of being sent.
        </li>
        <li>
          <strong>Listings</strong> stay on the site until they are removed.
          Maintainers can{" "}
          <a className="link" href={listingIssueUrl}>
            ask for a change or removal
          </a>{" "}
          at any time.
        </li>
        <li>
          <strong>Private messages</strong> are deleted within 12 months of the
          request being dealt with.
        </li>
        <li>
          <strong>Technical logs</strong> are kept by Vercel and Formspree for
          periods they set.
        </li>
      </ul>
    ),
  },
  {
    id: "cookies",
    label: "Cookies and statistics",
    heading: "Cookies and site statistics",
    content: (
      <>
        <p>
          This site doesn&apos;t set any cookies and doesn&apos;t use analytics
          or tracking, so there is no cookie banner.
        </p>
        <p>
          The site owner uses Google Search Console to see how the site does in
          Google search, such as which searches it appears in and how many
          people click through. Google provides these figures from its own
          search results. They don&apos;t identify you, and nothing is added to
          this site to collect them.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    label: "Your rights",
    heading: "Your rights",
    content: (
      <>
        <p>You can ask the site owner to:</p>
        <ul>
          <li>give you a copy of the information held about you</li>
          <li>correct it</li>
          <li>delete it</li>
          <li>limit how it is used, or stop using it</li>
        </ul>
        <p>
          You&apos;ll get a reply within one month. The form doesn&apos;t ask
          who you are, so you may need to say which project you submitted and
          roughly when.
        </p>
        <p>
          If you&apos;re unhappy with how your information is handled, you can{" "}
          <a className="link" href="https://ico.org.uk/make-a-complaint/">
            complain to the Information Commissioner&apos;s Office (ICO)
          </a>
          , the UK&apos;s data protection regulator.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    label: "Changes to this policy",
    heading: "Changes to this policy",
    content: (
      <p>
        If this policy changes, this page and the date at the top will be
        updated.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <DocPage
      title="Privacy policy"
      intro={
        <>
          <p>
            You can browse this site without an account. It collects very
            little: what you send through the Submit a project form or when you
            get in touch, and basic technical data needed to run the site.
          </p>
          <p className="mt-2 text-sm text-muted">
            Last updated: <time dateTime="2026-12-31">31 December 2026</time>
          </p>
        </>
      }
      sections={sections}
    />
  );
}
