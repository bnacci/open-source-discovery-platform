import { cacheLife } from "next/cache";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getLatestIssues,
  getProjectGuides,
  withGitHubDetails,
} from "@/lib/github";
import type { Project } from "@/lib/projectHelpers";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));

const project: Project = {
  id: 1,
  name: "Hello World",
  slug: "hello-world",
  repoUrl: "https://github.com/octocat/hello-world",
  description: "A small example project.",
  addedOn: "2026-12-12",
  helpTypes: ["code"],
  topics: ["example"],
};
const pushed_at = "2026-12-28T01:30:18Z";
const repoApi = "https://api.github.com/repos/octocat/hello-world";
const labelsApi = `${repoApi}/labels?per_page=100`;
const fetchMock = vi.fn<typeof fetch>();

/** Answers with an error for whatever isn't given. */
function mockGitHub(
  answers: Record<string, () => Response>,
  counts: Record<string, number> = {},
) {
  fetchMock.mockImplementation(async (input) => {
    const url = new URL(String(input));
    const count = counts[url.searchParams.get("q") ?? ""];
    if (url.pathname === "/search/issues" && count !== undefined) {
      return Response.json({ total_count: count, items: [] });
    }
    return answers[url.href]?.() ?? new Response("{}", { status: 404 });
  });
}

const withNames = (...names: string[]) => names.map((name) => ({ name }));
const search = (labels: string) =>
  `repo:octocat/hello-world is:issue is:open label:${labels}`;

describe("GitHub details", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("GITHUB_TOKEN", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    vi.mocked(cacheLife).mockClear();
    fetchMock.mockReset();
  });

  it.each([
    ["MIT", { spdx_id: "MIT", name: "MIT License" }],
    ["Other licence", { spdx_id: "NOASSERTION", name: "Other" }],
    ["No licence", null],
  ])("adds the licence %s and the last update", async (licence, license) => {
    mockGitHub({
      [repoApi]: () => Response.json({ license, pushed_at }),
      [labelsApi]: () => Response.json([]),
    });

    expect(await withGitHubDetails(project)).toMatchObject({
      ...project,
      licence,
      lastUpdated: pushed_at,
    });
    expect(vi.mocked(cacheLife).mock.calls).toEqual([["days"], ["days"]]);
  });

  it("matches the labels on every page and counts their open issues", async () => {
    const nextPage = `${labelsApi}&page=2`;
    mockGitHub(
      {
        [labelsApi]: () =>
          Response.json(withNames("bug", "Good First Issue", "help-wanted"), {
            headers: { link: `<${nextPage}>; rel="next"` },
          }),
        [nextPage]: () =>
          Response.json(withNames("first-timers-only", "wontfix"), {
            headers: { link: `<${labelsApi}>; rel="prev"` },
          }),
      },
      {
        [search('"Good First Issue","first-timers-only"')]: 54,
        [search('"help-wanted"')]: 81,
      },
    );

    expect(await withGitHubDetails(project)).toEqual({
      ...project,
      matchedLabels: {
        beginner: ["Good First Issue", "first-timers-only"],
        helpWanted: ["help-wanted"],
      },
      issueCounts: { beginner: 54, helpWanted: 81 },
    });
  });

  it("counts the listing's own labels, and nothing for a group without labels", async () => {
    mockGitHub(
      { [labelsApi]: () => Response.json(withNames("good first issue")) },
      { [search('"easy"')]: 3 },
    );

    const listed = { ...project, issueLabels: { beginner: ["easy"] } };
    expect((await withGitHubDetails(listed)).issueCounts).toEqual({
      beginner: 3,
      helpWanted: undefined,
    });
    expect(
      fetchMock.mock.calls.filter(([url]) => String(url).includes("/search/")),
    ).toHaveLength(1);
  });

  describe("latest issues", () => {
    const listed = ["one", "two", "three", "four"].map((name, index) => ({
      ...project,
      id: index + 1,
      name,
      repoUrl: `https://github.com/octocat/${name}`,
      issueLabels: { beginner: ["easy"], helpWanted: ["help"] },
    }));
    const issue = (title: string, day: number, assignees: object[] = []) => ({
      title,
      html_url: `https://github.com/octocat/x/issues/${day}`,
      created_at: `2026-12-${day}T10:00:00Z`,
      assignees,
      number: day,
      comments: 2,
      user: { login: "octocat" },
      labels: [{ name: "good first issue", color: "7057ff" }],
    });

    /** Answers the search for "easy" in each repository, and no other. */
    function mockSearch(found: Record<string, ReturnType<typeof issue>[]>) {
      fetchMock.mockImplementation(async (input) => {
        const query = new URL(String(input)).searchParams;
        const name = /^repo:octocat\/(\w+) .*label:"easy"$/.exec(
          query.get("q") ?? "",
        )?.[1];
        const items = name && found[name];
        if (!items) {
          return new Response("{}", { status: 403 });
        }
        expect(query.get("sort")).toBe("created");
        expect(query.get("order")).toBe("desc");
        return Response.json({ total_count: items.length, items });
      });
    }

    it("takes each project's newest unassigned issue, newest first, 3 at most", async () => {
      mockSearch({
        one: [issue("Oldest", 11)],
        two: [issue("Taken", 29, [{ login: "a" }]), issue("Free", 20)],
        three: [issue("Newest", 28), issue("Second of three", 27)],
        four: [issue("Third", 15)],
      });

      expect(await getLatestIssues(listed)).toEqual([
        {
          project: listed[2],
          title: "Newest",
          url: "https://github.com/octocat/x/issues/28",
          createdAt: "2026-12-28T10:00:00Z",
          number: 28,
          author: "octocat",
          comments: 2,
          labels: [{ name: "good first issue", color: "7057ff" }],
        },
        expect.objectContaining({ project: listed[1], title: "Free" }),
        expect.objectContaining({ project: listed[3], title: "Third" }),
      ]);
      expect(
        fetchMock.mock.calls.filter(([url]) =>
          String(url).includes("/labels?per_page=100"),
        ),
      ).toHaveLength(0);
    });

    it("leaves out a project without a free issue or an answer", async () => {
      mockSearch({
        one: [],
        two: [issue("Taken", 29, [{ login: "a" }])],
        four: [issue("Free", 15)],
      });

      expect(await getLatestIssues(listed)).toEqual([
        expect.objectContaining({ project: listed[3], title: "Free" }),
      ]);
    });

    it("finds none when GitHub can't be reached", async () => {
      fetchMock.mockRejectedValue(new TypeError("fetch failed"));

      expect(await getLatestIssues(listed)).toEqual([]);
    });
  });

  it.each([
    ["the repository is gone", async () => new Response("{}", { status: 404 })],
    [
      "GitHub can't be reached",
      async () => {
        throw new TypeError("fetch failed");
      },
    ],
    ["the answer isn't JSON", async () => new Response("<html>")],
  ])("leaves the project as it is when %s", async (_, answer) => {
    fetchMock.mockImplementation(answer);

    const { issueCounts, ...rest } = await withGitHubDetails(project);
    expect(rest).toEqual(project);
    expect(issueCounts).toEqual({});
    // Asks again sooner than after a good answer.
    expect(new Set(vi.mocked(cacheLife).mock.calls.flat())).toEqual(
      new Set(["hours"]),
    );
  });

  it("sends the token only when there is one", async () => {
    mockGitHub({
      [repoApi]: () => Response.json({ license: null, pushed_at }),
    });
    const sent = () =>
      new Headers(fetchMock.mock.lastCall?.[1]?.headers).get("authorization");

    await withGitHubDetails(project);
    expect(sent()).toBeNull();

    vi.stubEnv("GITHUB_TOKEN", "a-token");
    await withGitHubDetails(project);
    expect(sent()).toBe("Bearer a-token");
  });

  it("links to the contributor files a project has", async () => {
    const contributing = `${project.repoUrl}/blob/main/.github/CONTRIBUTING.md`;
    const codeOfConduct = `${project.repoUrl}/blob/main/CODE_OF_CONDUCT.md`;
    const profile = (code_of_conduct_file: unknown) => ({
      [`${repoApi}/community/profile`]: () =>
        Response.json({
          files: {
            contributing: { html_url: contributing },
            code_of_conduct_file,
          },
        }),
    });

    mockGitHub(profile({ html_url: codeOfConduct }));
    expect(await getProjectGuides(project.repoUrl)).toEqual({
      contributing,
      codeOfConduct,
    });

    mockGitHub(profile(null));
    expect(await getProjectGuides(project.repoUrl)).toEqual({ contributing });
  });

  it("doesn't know the contributor files when GitHub doesn't answer", async () => {
    mockGitHub({});

    expect(await getProjectGuides(project.repoUrl)).toBeUndefined();
    expect(vi.mocked(cacheLife).mock.calls).toEqual([["hours"]]);
  });
});
