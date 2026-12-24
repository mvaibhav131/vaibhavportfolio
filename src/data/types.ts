export interface SocialLink {
  id: string;
  name: string;
  href: string;
  icon: string;
}

export interface TechItem {
  label: string;
  icon: string;
  /** Pure-black logos need a filter to stay visible on dark surfaces. */
  invertOnDark?: boolean;
  /** Single-colour (currentColor) icons: tint with the accent or the foreground colour. */
  tone?: "accent" | "fg";
}

export interface SkillCategory {
  id: string;
  title: string;
  /** Short name for the tab. */
  label: string;
  blurb: string;
  highlights: string[];
  tech: string[];
  /** Extra search terms for the assistant. */
  keywords?: string;
}

export type ExperienceKind = "work" | "internship" | "volunteer";

export interface ExperienceItem {
  id: string;
  kind: ExperienceKind;
  role: string;
  company: string;
  /** Registered employer name when it differs from the brand, shown beside the company. */
  legalName?: string;
  companyUrl: string;
  logo: string;
  /** ISO year-month, e.g. "2023-06". */
  start: string;
  /** ISO year-month or "present". */
  end: string;
  location: string;
  summary: string;
  highlights: string[];
  /** Short accent pills shown in the card header, e.g. "AI-first workflow". */
  badges?: string[];
  tech?: string[];
}

export interface Degree {
  id: string;
  title: string;
  institution: string;
  logo: string;
  period: string;
  url: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  logo: string;
  url: string;
}

export interface ProfileSite {
  name: string;
  icon: string;
  url: string;
}

export interface Publication {
  id: string;
  title: string;
  description: string;
  url: string;
  year: number;
}

export type ProjectKind = "client" | "personal";

export interface Project {
  id: string;
  kind: ProjectKind;
  name: string;
  sector: string;
  description: string;
  /** One-line blurb (about 90 characters) for compact cards. */
  summary: string;
  poster: string;
  live?: string;
  repo?: string;
  stack: string[];
  featured?: boolean;
  /** What the author did, shown under the title, e.g. "Senior engineer · architecture". */
  role?: string;
  /** Short case-study bullets: decisions, architecture and outcomes. */
  highlights?: string[];
}

export interface OwnerRef {
  login: string;
  avatarUrl: string;
  url: string;
}

export interface RepoRef {
  name: string;
  url: string;
  owner: OwnerRef;
}

export interface PullRequestItem {
  id: string;
  title: string;
  url: string;
  state: "OPEN" | "MERGED" | "CLOSED";
  createdAt: string;
  number: number;
  changedFiles: number;
  additions: number;
  deletions: number;
  baseRepository: RepoRef;
}

export interface IssueItem {
  id: string;
  closed: boolean;
  title: string;
  createdAt: string;
  url: string;
  number: number;
  repository: RepoRef;
}

export interface PullRequestData {
  open: number;
  closed: number;
  merged: number;
  totalCount: number;
  data: PullRequestItem[];
}

export interface IssueData {
  open: number;
  closed: number;
  totalCount: number;
  data: IssueItem[];
}
