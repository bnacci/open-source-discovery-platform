"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectList } from "@/components/projects/ProjectList";
import { Button } from "@/components/shared/Button";
import { helpTypeLabels } from "@/lib/listingRules";
import type { Project, ProjectFilterValues } from "@/lib/projectHelpers";
import { filterProjects, normalizeProjectFilters } from "@/lib/projectHelpers";

const FILTER_KEYS = ["language", "topic", "help", "q"] as const;

export function ProjectsBrowser({
  projects,
  languages,
  topics,
}: {
  projects: readonly Project[];
  languages: readonly string[];
  topics: readonly string[];
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const urlQuery = searchParams.toString();
  const selected = normalizeProjectFilters(
    Object.fromEntries(searchParams.entries()),
    languages,
    topics,
  );
  const [draft, setDraft] = useState({
    values: selected,
    observedQuery: urlQuery,
    writtenQuery: null as string | null,
  });

  // The boxes keep what was chosen until it's applied. Next updates
  // searchParams a moment after we write the URL, so our own change leaves the
  // boxes alone, but a link or Back/Forward fills them in from the URL.
  if (urlQuery !== draft.observedQuery) {
    setDraft({
      values: urlQuery === draft.writtenQuery ? draft.values : selected,
      observedQuery: urlQuery,
      writtenQuery: null,
    });
  }

  const filtered = filterProjects(projects, selected);
  const active = FILTER_KEYS.filter((key) => selected[key]);

  function show(values: ProjectFilterValues) {
    const next = new URLSearchParams();
    for (const key of FILTER_KEYS) {
      const value = values[key]?.trim();
      if (value) next.set(key, value);
    }
    // "page" intentionally omitted (future #54 compat)
    const query = next.toString();
    setDraft((previous) => ({ ...previous, values, writtenQuery: query }));
    window.history.replaceState(
      null,
      "",
      query ? `${pathname}?${query}` : pathname,
    );
  }

  function clear() {
    show({});
  }

  function clearAndFocus() {
    clear();
    searchInputRef.current?.focus();
  }

  function remove(key: (typeof FILTER_KEYS)[number]) {
    show({ ...selected, [key]: undefined });
    searchInputRef.current?.focus();
  }

  return (
    <>
      <ProjectFilters
        languages={languages}
        topics={topics}
        selected={draft.values}
        appliedCount={Object.values(selected).filter(Boolean).length}
        onChange={(patch) =>
          setDraft((previous) => ({
            ...previous,
            values: { ...previous.values, ...patch },
          }))
        }
        onApply={() => show(draft.values)}
        onClear={clear}
        searchInputRef={searchInputRef}
      />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <p
          className="text-sm font-medium text-foreground"
          aria-live="polite"
          aria-atomic="true"
        >
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}{" "}
          found
        </p>
        {active.map((key) => {
          const label =
            key === "help" && selected.help
              ? helpTypeLabels[selected.help]
              : selected[key];

          return (
            <Button
              key={key}
              type="button"
              variant="outline"
              onClick={() => remove(key)}
              aria-label={`Remove filter: ${label}`}
              className="inline-flex min-h-9 min-w-0 items-center gap-2 rounded-full border-primary bg-card px-3 text-sm text-foreground hover:bg-chip-background"
            >
              {label}
              <span aria-hidden="true">×</span>
            </Button>
          );
        })}
      </div>
      {filtered.length === 0 ? (
        <div
          className="mt-8 rounded-xl border-2 border-dashed border-border bg-card px-6 py-12 text-center"
          role="status"
        >
          <p className="text-lg font-semibold text-heading">
            No projects match these filters.
          </p>
          <p className="mt-2 text-muted">
            Try removing a filter or{" "}
            <Button
              type="button"
              variant="link"
              className="inline min-h-0 min-w-0 border-0 p-0 text-base"
              onClick={clearAndFocus}
            >
              clear all filters
            </Button>
            .
          </p>
        </div>
      ) : (
        <div className="mt-6">
          <ProjectList projects={filtered} />
        </div>
      )}
    </>
  );
}
