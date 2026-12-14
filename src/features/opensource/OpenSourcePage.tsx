import { useState } from "react";
import { CircleDot, GitMerge, GitPullRequest, GitPullRequestClosed } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Container, PageHeader, SectionHeading } from "@/components/ui/Section";
import { Seo } from "@/components/ui/Seo";
import { issues, pullRequests } from "@/data/opensource";
import { profile } from "@/data/profile";
import type { IssueItem, PullRequestItem } from "@/data/types";
import { cn } from "@/lib/cn";
import { formatCompact, formatDate } from "@/lib/format";
import { monthlyActivity, repoBreakdown, totalLines } from "./activity";
import { ActivityChart } from "./ActivityChart";

const PAGE_SIZE = 6;

const stateStyles: Record<
  PullRequestItem["state"],
  { label: string; className: string; icon: typeof GitMerge }
> = {
  MERGED: {
    label: "Merged",
    className: "bg-violet-500/15 text-violet-700 dark:text-violet-400",
    icon: GitMerge,
  },
  OPEN: {
    label: "Open",
    className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
    icon: GitPullRequest,
  },
  CLOSED: {
    label: "Closed",
    className: "bg-rose-500/15 text-rose-700 dark:text-rose-400",
    icon: GitPullRequestClosed,
  },
};

function PullRequestRow({ item }: { item: PullRequestItem }) {
  const style = stateStyles[item.state];
  const StateIcon = style.icon;
  return (
    <li>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-3 rounded-2xl p-3 transition hover:bg-surface-2/60 sm:items-center sm:gap-4"
      >
        <span
          className={cn(
            "mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold sm:mt-0",
            style.className,
          )}
        >
          <StateIcon className="size-3.5" aria-hidden />
          {style.label}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{item.title}</span>
          <span className="block truncate text-xs text-muted">
            {item.baseRepository.owner.login}/{item.baseRepository.name} #{item.number} ·{" "}
            {formatDate(item.createdAt)}
          </span>
        </span>
        <span className="hidden shrink-0 font-mono text-xs sm:block">
          <span className="text-emerald-700 dark:text-emerald-400">
            +{formatCompact(item.additions)}
          </span>{" "}
          <span className="text-rose-700 dark:text-rose-400">
            −{formatCompact(item.deletions)}
          </span>
        </span>
      </a>
    </li>
  );
}

function IssueRow({ item }: { item: IssueItem }) {
  return (
    <li>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-3 rounded-2xl p-3 transition hover:bg-surface-2/60 sm:items-center sm:gap-4"
      >
        <span
          className={cn(
            "mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold sm:mt-0",
            item.closed
              ? "bg-violet-500/15 text-violet-700 dark:text-violet-400"
              : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
          )}
        >
          <CircleDot className="size-3.5" aria-hidden />
          {item.closed ? "Closed" : "Open"}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{item.title}</span>
          <span className="block truncate text-xs text-muted">
            {item.repository.owner.login}/{item.repository.name} #{item.number} ·{" "}
            {formatDate(item.createdAt)}
          </span>
        </span>
      </a>
    </li>
  );
}

function ShowMore({
  shown,
  total,
  onClick,
}: {
  shown: number;
  total: number;
  onClick: () => void;
}) {
  if (shown >= total) return null;
  return (
    <div className="mt-3 flex justify-center">
      <Button variant="ghost" size="sm" onClick={onClick}>
        Show more ({total - shown})
      </Button>
    </div>
  );
}

export default function OpenSourcePage() {
  const [prLimit, setPrLimit] = useState(PAGE_SIZE);
  const [issueLimit, setIssueLimit] = useState(PAGE_SIZE);

  const lines = totalLines(pullRequests.data);
  const repos = repoBreakdown(pullRequests.data);
  // Anchor the chart to the newest PR so a stale data snapshot doesn't render an empty chart.
  const latest = Math.max(
    ...pullRequests.data.map((item) => Date.parse(item.createdAt)),
    0,
  );
  const activity = monthlyActivity(
    pullRequests.data,
    12,
    latest ? new Date(latest) : new Date(),
  );

  const stats = [
    { label: "PRs merged", value: pullRequests.merged },
    { label: "PRs open", value: pullRequests.open },
    { label: "Issues closed", value: issues.closed },
    { label: "Repos contributed", value: repos.length },
  ];

  return (
    <>
      <Seo
        title="Open Source"
        path="/opensource"
        description="Open-source contributions by Vaibhav More: pull requests, issues and repositories."
      />
      <PageHeader
        eyebrow="Open source"
        title="Contributions & collaboration"
        description="Pull requests and issues across client codebases and my own projects, pulled from the GitHub API."
      />

      <Container className="space-y-12 pb-8">
        <Reveal>
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card
                key={stat.label}
                className="flex flex-col-reverse p-5 text-center sm:p-6"
              >
                <dt className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</dt>
                <dd className="text-gradient font-display text-4xl font-bold">
                  <CountUp value={stat.value} />
                </dd>
              </Card>
            ))}
          </dl>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <ActivityChart data={activity} />
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full p-5 sm:p-6">
              <h3 className="mb-4 font-display text-lg font-semibold">Code impact</h3>
              <p className="font-mono text-3xl font-semibold text-emerald-700 dark:text-emerald-400">
                +{formatCompact(lines.additions)}
              </p>
              <p className="mb-4 text-xs text-muted">lines added</p>
              <p className="font-mono text-3xl font-semibold text-rose-700 dark:text-rose-400">
                −{formatCompact(lines.deletions)}
              </p>
              <p className="text-xs text-muted">lines removed</p>
            </Card>
          </Reveal>
        </div>

        <section aria-labelledby="repos-heading">
          <SectionHeading
            eyebrow="Repositories"
            title={<span id="repos-heading">Where I contribute</span>}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map(({ repo, total, merged }) => (
              <li key={repo.url}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <Card interactive className="flex h-full items-center gap-4 p-4">
                    <img
                      src={repo.owner.avatarUrl}
                      alt=""
                      width={44}
                      height={44}
                      loading="lazy"
                      className="size-11 rounded-xl"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium">
                        {repo.owner.login}/{repo.name}
                      </p>
                      <p className="text-xs text-muted">
                        {total} PR{total === 1 ? "" : "s"} · {merged} merged
                      </p>
                    </div>
                  </Card>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section aria-labelledby="pr-heading">
            <h2 id="pr-heading" className="mb-3 font-display text-xl font-semibold">
              Recent pull requests
            </h2>
            <Card className="p-2">
              <ul>
                {pullRequests.data.slice(0, prLimit).map((item) => (
                  <PullRequestRow key={item.id} item={item} />
                ))}
              </ul>
            </Card>
            <ShowMore
              shown={prLimit}
              total={pullRequests.data.length}
              onClick={() => setPrLimit((value) => value + PAGE_SIZE)}
            />
          </section>

          <section aria-labelledby="issue-heading">
            <h2 id="issue-heading" className="mb-3 font-display text-xl font-semibold">
              Recent issues
            </h2>
            <Card className="p-2">
              <ul>
                {issues.data.slice(0, issueLimit).map((item) => (
                  <IssueRow key={item.id} item={item} />
                ))}
              </ul>
            </Card>
            <ShowMore
              shown={issueLimit}
              total={issues.data.length}
              onClick={() => setIssueLimit((value) => value + PAGE_SIZE)}
            />
          </section>
        </div>

        <div className="flex justify-center">
          <Button
            href={`https://github.com/${profile.github}`}
            variant="secondary"
            size="lg"
          >
            View GitHub profile
          </Button>
        </div>
      </Container>
    </>
  );
}
