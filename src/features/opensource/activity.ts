import type { PullRequestItem, RepoRef } from "@/data/types";

export interface MonthBucket {
  key: string;
  label: string;
  count: number;
}

/** Pull requests created per month for the trailing `months` months, oldest first. */
export function monthlyActivity(
  items: readonly PullRequestItem[],
  months = 12,
  now = new Date(),
): MonthBucket[] {
  const label = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
  const buckets: MonthBucket[] = [];
  for (let offset = months - 1; offset >= 0; offset--) {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    const key = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
    buckets.push({ key, label: label.format(date), count: 0 });
  }
  const byKey = new Map(buckets.map((bucket) => [bucket.key, bucket]));
  for (const item of items) {
    const bucket = byKey.get(item.createdAt.slice(0, 7));
    if (bucket) bucket.count += 1;
  }
  return buckets;
}

export interface RepoSummary {
  repo: RepoRef;
  total: number;
  merged: number;
}

export function repoBreakdown(items: readonly PullRequestItem[]): RepoSummary[] {
  const map = new Map<string, RepoSummary>();
  for (const item of items) {
    const key = item.baseRepository.url;
    const entry = map.get(key) ?? { repo: item.baseRepository, total: 0, merged: 0 };
    entry.total += 1;
    if (item.state === "MERGED") entry.merged += 1;
    map.set(key, entry);
  }
  return [...map.values()].sort((a, b) => b.total - a.total);
}

export function totalLines(items: readonly PullRequestItem[]): {
  additions: number;
  deletions: number;
} {
  return items.reduce(
    (sum, item) => ({
      additions: sum.additions + item.additions,
      deletions: sum.deletions + item.deletions,
    }),
    { additions: 0, deletions: 0 },
  );
}
