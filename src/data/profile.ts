import { yearsSince } from "@/lib/format";
import type { SocialLink } from "./types";

/**
 * Month ("YYYY-MM") professional experience is counted from. Every "N+ years" on the site is
 * computed from this, so the numbers roll over on their own — update only if the date is wrong.
 */
export const CAREER_START = "2020-12";
const years = yearsSince(CAREER_START);

export const profile = {
  name: "Vaibhav More",
  firstName: "Vaibhav",
  role: "Senior Full Stack & AI Engineer",
  roles: [
    "Senior Full Stack Engineer",
    "Agentic AI & LLM Engineer",
    "Architecture & Technical Leadership",
    "AI-Augmented Developer",
  ],
  tagline: `Senior engineer with ${years}+ years building scalable products and agentic AI systems — TypeScript end to end, multi-cloud on Azure and AWS, Bamboo CI/CD pipelines, RAG, MCP tools and LLM agents.`,
  bio: [
    `I'm a Senior Software Engineer based in Pune, India, with ${years}+ years of experience, currently at Kerv Digital on the UKRI research funding platform. I own work end to end — architecture, implementation and delivery — in TypeScript across React frontends and Fastify/Node.js services, deployed on Azure and AWS through Bamboo CI/CD pipelines.`,
    "AI is now part of both how I build and what I build. I work daily with AI coding agents (Cursor, GitHub Copilot, Claude) to move faster with tight feedback loops, and I design LLM-powered features using RAG, tool calling, MCP servers and agent frameworks like LangChain and LangGraph.",
    "Beyond code I focus on architecture and leadership: clean architecture and SOLID, design reviews, mentoring engineers and raising the quality bar through testing and CI/CD — across fintech, energy, EdTech and research-funding products at Kerv, Esyasoft, GrowthPal and Cognizant.",
  ],
  location: "Pune, Maharashtra, India",
  email: "vaibhavmore24051997@gmail.com",
  site: "https://vaibhavmore.in",
  github: "mvaibhav131",
  resumeUrl:
    "https://drive.google.com/file/d/1hDZEKRehGeMqvhrv9w_r_eAMrUKjRocu/view?usp=sharing",
  availability: "Open to interesting opportunities",
  /** Whole years of experience, computed from CAREER_START (shown as "N+"). */
  yearsOfExperience: years,
  /** AI tools and concepts shown on the hero. Ids come from src/data/tech.ts. */
  aiStack: ["openai", "claude", "langchain", "mcp", "cursor", "rag"],
  blogUrl: "https://medium.com/@vaibhavmore24051997/",
  mapUrl: "https://maps.google.com/?q=Pune,Maharashtra,India",
} as const;

export const socials: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/mvaibhav131",
    icon: "mdi:github",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/vaibhav131/",
    icon: "mdi:linkedin",
  },
  {
    id: "youtube",
    name: "YouTube",
    href: "https://www.youtube.com/@mvaibhav131",
    icon: "mdi:youtube",
  },
  {
    id: "gitlab",
    name: "GitLab",
    href: "https://gitlab.com/mvaibhav131",
    icon: "mdi:gitlab",
  },
  {
    id: "twitter",
    name: "X",
    href: "https://x.com/mvaibhav131",
    icon: "simple-icons:x",
  },
  {
    id: "instagram",
    name: "Instagram",
    href: "https://www.instagram.com/mvaibhav131/",
    icon: "mdi:instagram",
  },
  // {
  //   id: "facebook",
  //   name: "Facebook",
  //   href: "https://www.facebook.com/mvaibhav131/",
  //   icon: "mdi:facebook",
  // },
  {
    id: "email",
    name: "Email",
    href: `mailto:${profile.email}`,
    icon: "mdi:email-outline",
  },
];
