import {
  Briefcase,
  GraduationCap,
  GitPullRequest,
  Home,
  LayoutGrid,
  Mail,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  /** Shown in the mobile bottom bar; the rest live in the "More" sheet. */
  primary: boolean;
}

export const navItems: NavItem[] = [
  { label: "Home", path: "/", icon: Home, primary: true },
  { label: "Experience", path: "/experience", icon: Briefcase, primary: true },
  { label: "Projects", path: "/projects", icon: LayoutGrid, primary: true },
  { label: "Education", path: "/education", icon: GraduationCap, primary: false },
  { label: "Open Source", path: "/opensource", icon: GitPullRequest, primary: false },
  { label: "Contact", path: "/contact", icon: Mail, primary: true },
];
