import issuesJson from "./generated/issues.json";
import pullRequestsJson from "./generated/pull_requests.json";
import type { IssueData, PullRequestData } from "./types";

export const pullRequests = pullRequestsJson as PullRequestData;
export const issues = issuesJson as IssueData;
