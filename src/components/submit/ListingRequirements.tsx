import type { ReactNode } from "react";

const mustHave: ReactNode[] = [
  "A small, lesser-known project (under 500 stars is a rough guide).",
  "A public GitHub repository.",
  "An open source licence.",
  <>
    A contributing guide (for example a <code>CONTRIBUTING.md</code> file).
  </>,
  "Real code, not a placeholder or an empty demo.",
  "Not already listed on this site.",
  "No spam, malware or harmful content.",
];

const goodToHave: ReactNode[] = [
  "A Code of Conduct.",
  <>
    An open issue with a label that invites contributors, such as{" "}
    <code>good first issue</code>, <code>help wanted</code> or{" "}
    <code>contributions welcome</code>.
  </>,
  "Recent activity: a commit, or a reply to an issue, in the last 3 months.",
];

const groups = [
  {
    title: "Must have",
    items: mustHave,
    icon: "M3 8.5l3.5 3.5L13 4.5",
    iconClassName: "bg-(--primary) text-(--primary-foreground)",
  },
  {
    title: "Good to have",
    items: goodToHave,
    icon: "M8 3v10M3 8h10",
    iconClassName: "bg-(--chip-background) text-(--chip-foreground)",
  },
];

// Shared by the guidelines and the submit page, so both show the same rules.
export function ListingRequirements() {
  return (
    <div className="space-y-8 [&_code]:rounded [&_code]:bg-chip-background [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.875em] [&_code]:text-chip-foreground">
      {groups.map(({ title, items, icon, iconClassName }) => (
        <div key={title}>
          <h2 className="mt-0 mb-3 text-lg text-heading">{title}</h2>
          <ul className="m-0 list-none divide-y divide-border p-0">
            {items.map((item, index) => (
              <li key={index} className="flex gap-3 py-3 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${iconClassName}`}
                >
                  <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                    <path
                      d={icon}
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
