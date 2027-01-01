import type { ReactNode } from "react";

interface DocSection {
  id: string;
  /** Label in the table of contents. */
  label: string;
  /** Omit when the content brings its own headings. */
  heading?: string;
  content: ReactNode;
}

interface DocPageProps {
  title: string;
  intro: ReactNode;
  sections: DocSection[];
}

/** Layout for long text pages, with a table of contents. */
export function DocPage({ title, intro, sections }: DocPageProps) {
  return (
    <div className="page">
      <div className="page-header">
        <h1>{title}</h1>
        <div className="mb-8">{intro}</div>
      </div>

      <div className="mx-auto grid items-start gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav
          aria-label="On this page"
          className="rounded-4xl border border-border bg-card p-4 corner-squircle lg:sticky lg:top-28 lg:border-0 lg:bg-transparent lg:p-0"
        >
          <p className="mb-2 px-3 text-sm font-semibold text-heading">
            On this page
          </p>
          <ul className="space-y-0.5">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-focus"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 divide-y divide-border leading-relaxed [&_li]:mt-2 [&_li]:max-w-[75ch] [&_p]:mb-3 [&_p]:max-w-[75ch] [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-6">
          {sections.map(({ id, heading, content }) => (
            <section
              key={id}
              id={id}
              className="scroll-mt-28 py-8 first:pt-0 last:pb-0"
            >
              {heading && <h2 className="mt-0 mb-4 text-xl">{heading}</h2>}
              {content}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
