import type { PullRequestItem } from "@/data/types";
import { monthlyActivity, repoBreakdown, totalLines } from "./activity";

const repo = (name: string) => ({
  name,
  url: `https://github.com/acme/${name}`,
  owner: { login: "acme", avatarUrl: "", url: "https://github.com/acme" },
});

const pr = (
  id: string,
  createdAt: string,
  state: PullRequestItem["state"],
  name = "web",
): PullRequestItem => ({
  id,
  title: id,
  url: `https://github.com/acme/${name}/pull/1`,
  state,
  createdAt,
  number: 1,
  changedFiles: 2,
  additions: 10,
  deletions: 4,
  baseRepository: repo(name),
});

describe("open-source activity helpers", () => {
  const items = [
    pr("a", "2026-05-02T10:00:00Z", "MERGED"),
    pr("b", "2026-05-20T10:00:00Z", "OPEN"),
    pr("c", "2026-03-11T10:00:00Z", "MERGED", "api"),
    pr("old", "2019-01-01T10:00:00Z", "MERGED"),
  ];

  it("buckets pull requests per month and ignores anything outside the window", () => {
    const buckets = monthlyActivity(items, 4, new Date(Date.UTC(2026, 4, 31)));
    expect(buckets.map((bucket) => bucket.key)).toEqual([
      "2026-02",
      "2026-03",
      "2026-04",
      "2026-05",
    ]);
    expect(buckets.map((bucket) => bucket.count)).toEqual([0, 1, 0, 2]);
  });

  it("ranks repositories by contribution count", () => {
    const [first, second] = repoBreakdown(items);
    expect(first).toMatchObject({ total: 3, merged: 2 });
    expect(first?.repo.name).toBe("web");
    expect(second?.repo.name).toBe("api");
  });

  it("sums changed lines", () => {
    expect(totalLines(items)).toEqual({ additions: 40, deletions: 16 });
  });
});
