import { degrees, certifications, profileSites, publications } from "@/data/education";
import { experience } from "@/data/experience";
import { issues, pullRequests } from "@/data/opensource";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { getTech } from "@/data/tech";
import { formatPeriod } from "@/lib/format";
import { getCompanies } from "@/lib/stats";

export interface AssistantLink {
  label: string;
  href: string;
}

export interface KnowledgeChunk {
  id: string;
  title: string;
  /** Text shown to the visitor (and sent to the LLM as grounding context). */
  answer: string;
  /** Extra search-only terms. */
  keywords?: string;
  links?: AssistantLink[];
}

const labels = (ids: readonly string[]) => ids.map((id) => getTech(id).label).join(", ");

/** Builds the assistant's knowledge base from the same data that powers the site. */
export function buildKnowledge(): KnowledgeChunk[] {
  const years = profile.yearsOfExperience;
  const current = experience.find((item) => item.end === "present");
  const work = experience.filter((item) => item.kind === "work");
  const chunks: KnowledgeChunk[] = [];

  chunks.push({
    id: "about",
    title: "About Vaibhav",
    keywords:
      "who about introduce introduction summary bio background tell me yourself person developer engineer",
    answer: `${profile.name} is a ${profile.role} based in ${profile.location} with ${years}+ years of experience${current ? `, currently at ${current.company} on the UKRI research funding platform` : ""}. He builds TypeScript-first products deployed on Azure and AWS through Bamboo CI/CD pipelines, designs agentic AI features (RAG, MCP, LangChain), works AI-first with Cursor and Copilot, and leads through architecture, code reviews and mentoring.`,
    links: [{ label: "About section", href: "/#about" }],
  });

  chunks.push({
    id: "ai-engineering",
    title: "AI and agentic engineering skills",
    keywords:
      "ai artificial intelligence llm genai generative agentic agent agents rag retrieval mcp model context protocol langchain langgraph prompt embeddings vector openai claude gemini deepseek openrouter evals guardrails",
    answer: `Vaibhav works with agentic AI: ${labels(["rag", "agents", "langchain", "langgraph", "mcp", "toolcalling", "embeddings", "pgvector", "openai", "claude", "gemini", "deepseek", "openrouter"])}.\n• RAG pipelines with embeddings and vector search\n• Agents with tool calling, planning and human-in-the-loop control\n• MCP servers to give agents safe access to tools and data\n• Multi-model LLM routing through the OpenRouter API (OpenAI, Claude, Gemini, DeepSeek)\n• Evals and guardrails for reliable LLM features`,
    links: [{ label: "AI skills", href: "/#skills" }],
  });

  chunks.push({
    id: "ai-assisted-development",
    title: "AI-assisted development Cursor Copilot Claude",
    keywords:
      "cursor copilot github claude code ai assisted development coding assistant vibe productivity workflow tools use",
    answer:
      "Vaibhav works AI-first at Kerv Digital: Cursor, GitHub Copilot and Claude speed up feature delivery, refactors, test generation and code review, always with human-in-the-loop quality gates.",
    links: [{ label: "Experience", href: "/experience" }],
  });

  chunks.push({
    id: "leadership",
    title: "Technical leadership and mentoring",
    keywords:
      "leadership lead leader mentor mentoring manage team code review sprint agile ownership standards senior",
    answer:
      "Leadership: Vaibhav leads design discussions, runs code reviews, mentors junior engineers, drives sprint planning and sets engineering standards, while staying hands-on in the code.",
    links: [{ label: "Experience", href: "/experience" }],
  });

  chunks.push({
    id: "architecture",
    title: "Architecture and system design",
    keywords:
      "architecture architect system design microservices event driven serverless clean solid scalable ADR design docs",
    answer:
      "Architecture: event-driven and serverless systems on Azure and AWS, microservices with clean architecture and SOLID, design docs and ADRs, and a focus on reliability, performance and cost.",
    links: [{ label: "Skills", href: "/#skills" }],
  });

  if (current) {
    chunks.push({
      id: "current-role",
      title: "Current role",
      keywords:
        "current present now today currently working employer company role position",
      answer: `${current.role} at ${current.company} since ${formatPeriod(current.start, current.end).split(" — ")[0]} (${current.location}). ${current.summary}`,
      links: [{ label: "Experience", href: "/experience" }],
    });
  }

  chunks.push({
    id: "career",
    title: "Career timeline work history",
    keywords:
      "experience career work history jobs companies employers timeline years professional",
    answer: `${years}+ years across ${getCompanies().length} companies:\n${work
      .map(
        (item) =>
          `• ${item.company} — ${item.role} (${formatPeriod(item.start, item.end)})`,
      )
      .join("\n")}`,
    links: [{ label: "Full experience", href: "/experience" }],
  });

  for (const item of work) {
    chunks.push({
      id: `exp-${item.id}`,
      title: `${item.role} at ${item.company}`,
      keywords: `${item.company} ${item.legalName ?? ""} ${labels(item.tech ?? [])} ${item.location}`,
      answer: `${item.role} at ${item.company}${item.legalName ? ` (${item.legalName})` : ""} (${formatPeriod(item.start, item.end)}, ${item.location}). ${item.summary}\n${item.highlights.map((h) => `• ${h}`).join("\n")}`,
      links: [{ label: `${item.company} details`, href: "/experience" }],
    });
  }

  const other = experience.filter((item) => item.kind !== "work");
  chunks.push({
    id: "internships-volunteering",
    title: "Internships and volunteering",
    keywords:
      "internship intern volunteer volunteering fukoku apurva vidyarthi ijsrem autodesk msbte",
    answer: other
      .map(
        (item) =>
          `• ${item.role} — ${item.company} (${formatPeriod(item.start, item.end)})`,
      )
      .join("\n"),
    links: [{ label: "Experience", href: "/experience" }],
  });

  chunks.push({
    id: "skills-overview",
    title: "Skills and tech stack",
    keywords:
      "skills tech technologies stack languages frameworks tools proficient expertise know",
    answer: `Core stack: ${labels(["react", "nextjs", "typescript", "vite", "nodejs", "fastify", "nestjs", "express", "graphql"])}.\nAI: ${labels(["rag", "agents", "langchain", "langgraph", "mcp", "openai", "claude", "cursor", "copilot"])}.\nCloud & DevOps: ${labels(["aws", "docker", "kubernetes", "githubactions", "terraform"])}.\nData: ${labels(["postgresql", "pgvector", "mongodb", "mysql", "redis", "kafka"])}.`,
    links: [{ label: "Skills", href: "/#skills" }],
  });

  for (const category of skills) {
    chunks.push({
      id: `skills-${category.id}`,
      title: category.title,
      keywords: `${labels(category.tech)} ${category.keywords ?? ""}`,
      answer: `${category.title}: ${labels(category.tech)}.\n${category.highlights.map((h) => `• ${h}`).join("\n")}`,
      links: [{ label: "Skills", href: "/#skills" }],
    });
  }

  chunks.push({
    id: "cloud-multi",
    title: "Cloud experience Azure and AWS",
    keywords:
      "aws azure cloud multi cloud serverless lambda sqs s3 ec2 api gateway gcp devops ci cd pipeline bamboo terraform docker kubernetes ukri",
    answer:
      "Cloud: Vaibhav delivers on both Azure and AWS (plus GCP exposure). On the UKRI platform he works in TypeScript with Terraform-provisioned infrastructure and Atlassian Bamboo CI/CD pipelines (build, test, SonarQube quality gates, deploy). He also builds event-driven serverless components on AWS (Lambda, API Gateway, SQS, S3, EC2) and containerises with Docker and Kubernetes.",
    links: [{ label: "Cloud skills", href: "/#skills" }],
  });

  chunks.push({
    id: "projects-overview",
    title: "Projects overview",
    keywords:
      "projects portfolio built apps applications work showcase client personal best",
    answer: `Highlighted projects: ${projects
      .filter((p) => p.featured)
      .map((p) => `${p.name} (${p.sector})`)
      .join("; ")}.\nClient work:\n${projects
      .filter((p) => p.kind === "client")
      .map((p) => `• ${p.name} — ${p.sector}`)
      .join("\n")}\nPersonal projects: ${projects
      .filter((p) => p.kind === "personal")
      .map((p) => p.name)
      .join(", ")}.`,
    links: [{ label: "All projects", href: "/projects" }],
  });

  for (const project of projects) {
    const story = project.highlights?.length
      ? `\n${project.role ? `Role: ${project.role}.\n` : ""}${project.highlights.map((item) => `• ${item}`).join("\n")}`
      : "";
    chunks.push({
      id: `project-${project.id}`,
      title: project.name,
      keywords: `project ${project.sector} ${project.kind} ${labels(project.stack)}${project.featured ? " best top highlight" : ""}`,
      answer: `${project.name} (${project.sector}). ${project.description}${story}\nTech: ${labels(project.stack)}.`,
      links: [
        { label: "Projects", href: "/projects" },
        ...(project.live ? [{ label: `${project.name} live`, href: project.live }] : []),
      ],
    });
  }

  chunks.push({
    id: "education",
    title: "Education and degrees",
    keywords:
      "education degree college university school study studied diploma engineering sppu msbte masai bootcamp",
    answer: degrees
      .map((d) => `• ${d.title} — ${d.institution} (${d.period})`)
      .join("\n"),
    links: [{ label: "Education", href: "/education" }],
  });

  chunks.push({
    id: "certifications",
    title: "Certifications and courses",
    keywords:
      "certificate certification certified course courses training docker gcp cybersecurity",
    answer: certifications.map((c) => `• ${c.title} — ${c.issuer}`).join("\n"),
    links: [{ label: "Certifications", href: "/education" }],
  });

  chunks.push({
    id: "publications",
    title: "Publications and research papers",
    keywords: "publication publications paper papers research published journal ijsrem",
    answer: publications.map((p) => `• ${p.title} (${p.year})`).join("\n"),
    links: [{ label: "Publications", href: "/education" }],
  });

  chunks.push({
    id: "opensource",
    title: "Open source contributions",
    keywords:
      "open source opensource github contributions pull requests prs issues repositories commits",
    answer: `${pullRequests.merged} pull requests merged, ${pullRequests.open} open and ${pullRequests.closed} closed, plus ${issues.totalCount} issues, mostly in the aptutors website repositories and personal projects.`,
    links: [
      { label: "Open source", href: "/opensource" },
      { label: "GitHub", href: `https://github.com/${profile.github}` },
    ],
  });

  chunks.push({
    id: "contact",
    title: "Contact details",
    keywords: "contact email reach message touch connect linkedin social phone call talk",
    answer: `Email: ${profile.email}\nLinkedIn: linkedin.com/in/vaibhav131\nGitHub: github.com/${profile.github}\nYou can also use the contact form — replies usually arrive within 24 hours.`,
    links: [
      { label: "Contact page", href: "/contact" },
      { label: "Email", href: `mailto:${profile.email}` },
    ],
  });

  chunks.push({
    id: "availability",
    title: "Availability and hiring",
    keywords:
      "hire hiring available availability freelance opportunity opportunities open job offer role work together collaborate",
    answer: `${profile.availability}. If you have a role, project or idea, email ${profile.email} or use the contact form.`,
    links: [{ label: "Contact", href: "/contact" }],
  });

  chunks.push({
    id: "location",
    title: "Location",
    keywords:
      "location where based city pune india maharashtra live from country timezone",
    answer: `Vaibhav is based in ${profile.location}.`,
    links: [{ label: "Map", href: profile.mapUrl }],
  });

  chunks.push({
    id: "resume",
    title: "Resume CV",
    keywords: "resume cv download pdf curriculum vitae",
    answer: "You can view or download Vaibhav's resume from the link below.",
    links: [{ label: "Open resume", href: profile.resumeUrl }],
  });

  chunks.push({
    id: "profiles",
    title: "Coding profiles and online presence",
    keywords:
      "profiles leetcode hackerrank codechef codeforces medium blog articles writing replit postman",
    answer: profileSites.map((site) => `• ${site.name}`).join("\n"),
    links: [
      { label: "Profiles", href: "/education" },
      { label: "Blog", href: profile.blogUrl },
    ],
  });

  chunks.push({
    id: "this-site",
    title: "How this website is built",
    keywords:
      "website site built made portfolio technology stack react vite tailwind how",
    answer:
      "This portfolio is a React 19 + TypeScript single-page app built with Vite, Tailwind CSS v4 and React Router, managed with pnpm. It has a Light/Dark/System theme with six accent colours, a command palette (Ctrl/⌘ K) and this AI assistant.",
  });

  return chunks;
}
