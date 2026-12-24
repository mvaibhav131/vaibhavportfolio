import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export function getCompanies(): string[] {
  return [
    ...new Set(
      experience
        .filter((item) => item.kind === "work" && item.company !== "Masai School")
        .map((item) => item.company),
    ),
  ];
}

/** Distinct technologies used across roles and projects. */
export function getTechCount(): number {
  return new Set([
    ...experience.flatMap((item) => item.tech ?? []),
    ...projects.flatMap((project) => project.stack),
  ]).size;
}

export function getStats(): Stat[] {
  return [
    { label: "Years of experience", value: profile.yearsOfExperience, suffix: "+" },
    { label: "Projects delivered", value: projects.length, suffix: "" },
    { label: "Companies", value: getCompanies().length, suffix: "" },
    { label: "Technologies used", value: getTechCount(), suffix: "" },
  ];
}

export interface TechUsage {
  projects: number;
  roles: number;
  /** Used in the current role, so part of the daily stack. */
  current: boolean;
}

const usageCache = new Map<string, TechUsage>();

/** How often a technology shows up across projects and roles, derived from the data files. */
export function getTechUsage(id: string): TechUsage {
  const cached = usageCache.get(id);
  if (cached) return cached;
  const used = experience.filter((item) => item.tech?.includes(id));
  const usage: TechUsage = {
    projects: projects.filter((project) => project.stack.includes(id)).length,
    roles: used.length,
    current: used.some((item) => item.end === "present"),
  };
  usageCache.set(id, usage);
  return usage;
}

/** Technologies used in the current role. */
export function getCurrentStack(): { company: string; tech: string[] } | undefined {
  const role = experience.find((item) => item.end === "present" && item.tech?.length);
  return role?.tech ? { company: role.company, tech: role.tech } : undefined;
}
