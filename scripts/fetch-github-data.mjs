/**
 * Refreshes src/data/generated/{pull_requests,issues,organizations}.json from the GitHub GraphQL API.
 * The token is only used here (locally or in CI) and is never shipped to the browser.
 *
 * Usage: GITHUB_TOKEN=... GITHUB_USERNAME=mvaibhav131 pnpm data:github
 */
import { mkdirSync, writeFileSync } from "node:fs";

const token = process.env.GITHUB_TOKEN;
const login = process.env.GITHUB_USERNAME ?? "mvaibhav131";
const OUT = "src/data/generated";

if (!token) {
  console.error(
    "GITHUB_TOKEN is required (a classic token with public_repo / read:user is enough).",
  );
  process.exit(1);
}

async function graphql(query) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ query }),
  });
  const body = await response.json();
  if (!response.ok || body.errors) {
    throw new Error(
      `GitHub API error: ${JSON.stringify(body.errors ?? response.statusText)}`,
    );
  }
  return body.data.user;
}

const repoFields = `name url owner { login avatarUrl url }`;

const [pullRequests, issues, contributed] = await Promise.all([
  graphql(`query { user(login: "${login}") {
    pullRequests(last: 100, orderBy: {field: CREATED_AT, direction: DESC}) {
      nodes { id title url state createdAt number changedFiles additions deletions
        mergedBy { avatarUrl url login }
        baseRepository { ${repoFields} } }
    } } }`),
  graphql(`query { user(login: "${login}") {
    issues(last: 100, orderBy: {field: CREATED_AT, direction: DESC}) {
      nodes { id closed title createdAt url number
        assignees(first: 10) { nodes { avatarUrl name url } }
        repository { ${repoFields} } }
    } } }`),
  graphql(`query { user(login: "${login}") {
    repositoriesContributedTo(last: 100) { nodes { owner { login avatarUrl url __typename } } }
  } }`),
]);

const prs = pullRequests.pullRequests.nodes;
const count = (items, predicate) => items.filter(predicate).length;

const issueNodes = issues.issues.nodes;
const orgs = new Map();
for (const { owner } of contributed.repositoriesContributedTo.nodes) {
  if (owner.__typename === "Organization") orgs.set(owner.login, owner);
}

mkdirSync(OUT, { recursive: true });
const write = (name, data) =>
  writeFileSync(`${OUT}/${name}.json`, `${JSON.stringify(data, null, 2)}\n`);

write("pull_requests", {
  open: count(prs, (pr) => pr.state === "OPEN"),
  closed: count(prs, (pr) => pr.state === "CLOSED"),
  merged: count(prs, (pr) => pr.state === "MERGED"),
  totalCount: prs.length,
  data: prs,
});
write("issues", {
  open: count(issueNodes, (issue) => !issue.closed),
  closed: count(issueNodes, (issue) => issue.closed),
  totalCount: issueNodes.length,
  data: issueNodes,
});
write("organizations", { data: [...orgs.values()] });

console.log(
  `Updated ${prs.length} pull requests, ${issueNodes.length} issues, ${orgs.size} organisations.`,
);
