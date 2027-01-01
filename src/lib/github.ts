import "server-only";
import { cacheLife } from "next/cache";
import {
  getIssueLabels,
  getIssueSearch,
  type IssueGroup,
  type Project,
} from "@/lib/projectHelpers";

type GitHubDetails = Pick<Project, "licence" | "lastUpdated">;

/** Links to the files a contributor should read first. One the project doesn't have is left out. */
export type ProjectGuides = { contributing?: string; codeOfConduct?: string };

export type LatestIssue = {
  project: Project;
  title: string;
  url: string;
  createdAt: string;
  number?: number;
  author?: string;
  comments?: number;
  labels?: { name: string; color: string }[];
};

type IssueSearch = {
  count: number;
  newestUnassigned?: Omit<LatestIssue, "project">;
};

// Labels that invite contributors, written as normalizeLabel leaves them.
const knownLabels: Record<IssueGroup, readonly string[]> = {
  beginner: ["goodfirstissue", "firsttimersonly", "beginnerfriendly"],
  helpWanted: ["helpwanted", "contributionswelcome", "upforgrabs"],
};

function normalizeLabel(label: string): string {
  return label.toLowerCase().replace(/[\s-]/g, "");
}

function getRepoName(repoUrl: string): string {
  return repoUrl.replace("https://github.com/", "");
}

async function fetchFromGitHub(url: string): Promise<Response> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status}`);
  }
  return response;
}

async function getGitHubDetails(repoUrl: string): Promise<GitHubDetails> {
  "use cache";

  try {
    const response = await fetchFromGitHub(
      `https://api.github.com/repos/${getRepoName(repoUrl)}`,
    );
    const { license, pushed_at } = await response.json();
    let licence = "No licence";
    if (license) {
      // GitHub calls a licence that it doesn't recognise NOASSERTION.
      licence =
        license.spdx_id === "NOASSERTION" ? "Other licence" : license.spdx_id;
    }
    cacheLife("days");
    return { licence, lastUpdated: pushed_at };
  } catch (error) {
    console.warn(`No GitHub details for ${repoUrl}:`, error);
    // Leave them out for an hour rather than a day.
    cacheLife("hours");
    return {};
  }
}

/** Undefined when GitHub doesn't answer. */
export async function getProjectGuides(
  repoUrl: string,
): Promise<ProjectGuides | undefined> {
  "use cache";

  try {
    const response = await fetchFromGitHub(
      `https://api.github.com/repos/${getRepoName(repoUrl)}/community/profile`,
    );
    const { files } = await response.json();
    const guides = {
      contributing: files.contributing?.html_url,
      codeOfConduct: files.code_of_conduct_file?.html_url,
    };
    cacheLife("days");
    return guides;
  } catch (error) {
    console.warn(`No community profile for ${repoUrl}:`, error);
    cacheLife("hours");
    return undefined;
  }
}

async function getMatchedLabels(
  repoUrl: string,
): Promise<Project["matchedLabels"]> {
  "use cache";

  try {
    const names: string[] = [];
    let url: string | undefined =
      `https://api.github.com/repos/${getRepoName(repoUrl)}/labels?per_page=100`;
    while (url) {
      const response = await fetchFromGitHub(url);
      const labels: { name: string }[] = await response.json();
      names.push(...labels.map((label) => label.name));
      url = response.headers.get("link")?.match(/<([^>]+)>; rel="next"/)?.[1];
    }
    const match = (group: IssueGroup) =>
      names.filter((name) => knownLabels[group].includes(normalizeLabel(name)));
    cacheLife("days");
    return { beginner: match("beginner"), helpWanted: match("helpWanted") };
  } catch (error) {
    console.warn(`No labels for ${repoUrl}:`, error);
    cacheLife("hours");
    return undefined;
  }
}

async function searchOpenIssues(
  repoUrl: string,
  labels: readonly string[],
): Promise<IssueSearch | undefined> {
  "use cache";

  try {
    const search = new URLSearchParams({
      q: `repo:${getRepoName(repoUrl)} ${getIssueSearch(labels)}`,
      sort: "created",
      order: "desc",
      per_page: "100",
    });
    const response = await fetchFromGitHub(
      `https://api.github.com/search/issues?${search}`,
    );
    const {
      total_count,
      items,
    }: {
      total_count: number;
      items: {
        title: string;
        html_url: string;
        created_at: string;
        assignees: unknown[];
        number: number;
        comments: number;
        user: { login: string } | null;
        labels: { name: string; color: string }[];
      }[];
    } = await response.json();
    const newest = items.find((issue) => issue.assignees.length === 0);
    cacheLife("days");
    return {
      count: total_count,
      newestUnassigned: newest && {
        title: newest.title,
        url: newest.html_url,
        createdAt: newest.created_at,
        number: newest.number,
        author: newest.user?.login,
        comments: newest.comments,
        labels: newest.labels.map(({ name, color }) => ({ name, color })),
      },
    };
  } catch (error) {
    console.warn(`No issues for ${repoUrl}:`, error);
    cacheLife("hours");
    return undefined;
  }
}

async function getIssueDetails({
  repoUrl,
  issueLabels,
}: Project): Promise<Pick<Project, "matchedLabels" | "issueCounts">> {
  const matchedLabels = await getMatchedLabels(repoUrl);
  const labels = getIssueLabels({ issueLabels, matchedLabels });
  const count = async (group: IssueGroup) =>
    labels[group].length > 0
      ? (await searchOpenIssues(repoUrl, labels[group]))?.count
      : undefined;
  const [beginner, helpWanted] = await Promise.all([
    count("beginner"),
    count("helpWanted"),
  ]);
  return { matchedLabels, issueCounts: { beginner, helpWanted } };
}

/** The newest good first issue of each project that nobody is assigned to, newest first. */
export async function getLatestIssues(
  projects: readonly Project[],
): Promise<LatestIssue[]> {
  const issues = await Promise.all(
    projects.map(async (project) => {
      const matchedLabels =
        project.issueLabels?.beginner === undefined
          ? await getMatchedLabels(project.repoUrl)
          : project.matchedLabels;
      const { beginner } = getIssueLabels({ ...project, matchedLabels });
      const found =
        beginner.length > 0
          ? await searchOpenIssues(project.repoUrl, beginner)
          : undefined;
      return found?.newestUnassigned
        ? [{ project, ...found.newestUnassigned }]
        : [];
    }),
  );
  return issues
    .flat()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 3);
}

/** The project with what GitHub says about it. Whatever GitHub doesn't give is left out. */
export async function withGitHubDetails(project: Project): Promise<Project> {
  const [details, issueDetails] = await Promise.all([
    getGitHubDetails(project.repoUrl),
    getIssueDetails(project),
  ]);
  return { ...project, ...details, ...issueDetails };
}
