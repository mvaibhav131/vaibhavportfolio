export interface FocusArea {
  id: string;
  title: string;
  description: string;
  points: string[];
  /** Tech ids (src/data/tech.ts) displayed as a logo row. */
  tech: string[];
  icon: "ai" | "architecture" | "leadership";
}

/** The three pillars shown right under the hero. */
export const focusAreas: FocusArea[] = [
  {
    id: "ai",
    icon: "ai",
    title: "AI & Agentic Engineering",
    description:
      "I build LLM-powered features and work AI-first, so teams ship faster without lowering the bar.",
    points: [
      "RAG pipelines, embeddings and vector search",
      "Agents with LangChain / LangGraph and tool calling",
      "MCP servers and tool integrations",
      "AI-assisted delivery with Cursor, Copilot and Claude",
    ],
    tech: ["openai", "claude", "langchain", "mcp", "cursor", "pgvector"],
  },
  {
    id: "architecture",
    icon: "architecture",
    title: "Architecture & Systems",
    description:
      "Scalable, observable systems designed around clear boundaries and honest trade-offs.",
    points: [
      "Event-driven and serverless design on Azure and AWS",
      "Microservices, clean architecture and SOLID",
      "Design docs, ADRs and system design reviews",
      "Reliability, performance and cost awareness",
    ],
    tech: ["azure", "aws", "kubernetes", "kafka", "terraform", "docker"],
  },
  {
    id: "leadership",
    icon: "leadership",
    title: "Technical Leadership",
    description:
      "I grow engineers and raise engineering standards while staying hands-on in the code.",
    points: [
      "Mentoring and pairing with junior engineers",
      "Code reviews and quality gates in CI/CD",
      "Sprint planning and cross-functional delivery",
      "Owning outcomes from design to production",
    ],
    tech: ["leadership", "mentoring", "codereview", "agile", "bamboo", "jira"],
  },
];
