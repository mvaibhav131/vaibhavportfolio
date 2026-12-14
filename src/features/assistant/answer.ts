import { profile } from "@/data/profile";
import { buildKnowledge, type AssistantLink, type KnowledgeChunk } from "./knowledge";
import { buildIndex, search, type SearchIndex } from "./search";

export interface AssistantAnswer {
  text: string;
  links: AssistantLink[];
  /** Grounding context for an LLM, built from the best-matching chunks. */
  context: string;
  matched: boolean;
}

export const SUGGESTIONS = [
  "What is Vaibhav's tech stack?",
  "Does he work with AI agents, RAG and MCP?",
  "Which AI tools does he use at work?",
  "Tell me about his current role",
  "What are his leadership and architecture skills?",
  "Show me his best projects",
  "Which cloud platforms does he work with?",
  "Is he open to new opportunities?",
  "How can I contact him?",
  "What is his education?",
  "What open source work has he done?",
] as const;

let cache: { chunks: KnowledgeChunk[]; index: SearchIndex } | undefined;

function getKnowledgeIndex() {
  cache ??= (() => {
    const chunks = buildKnowledge();
    return { chunks, index: buildIndex(chunks) };
  })();
  return cache;
}

const GREETING = /^\s*(hi|hello|hey|hola|namaste|yo|good (morning|afternoon|evening))\b/i;
const THANKS = /\b(thanks|thank you|thx|cheers)\b/i;

/** Minimum BM25 score before an answer is considered relevant. */
const RELEVANCE_THRESHOLD = 1.2;

export function answerLocally(question: string): AssistantAnswer {
  const { index } = getKnowledgeIndex();

  if (GREETING.test(question) && question.trim().split(/\s+/).length <= 4) {
    return {
      text: `Hi! 👋 I'm ${profile.firstName}'s portfolio assistant. Ask me about his experience, skills, projects or how to get in touch.`,
      links: [],
      context: "",
      matched: true,
    };
  }
  if (THANKS.test(question)) {
    return {
      text: "You're welcome! Anything else you'd like to know?",
      links: [],
      context: "",
      matched: true,
    };
  }

  const results = search(index, question, 4);
  const [best, second] = results;

  if (!best || best.score < RELEVANCE_THRESHOLD) {
    return {
      text: `I couldn't find that in ${profile.firstName}'s portfolio. Try asking about his skills, experience, projects, education — or reach him directly at ${profile.email}.`,
      links: [{ label: "Contact", href: "/contact" }],
      context: results.map(({ chunk }) => `${chunk.title}: ${chunk.answer}`).join("\n\n"),
      matched: false,
    };
  }

  // Include a second chunk only when it is nearly as relevant as the first.
  const picked = second && second.score >= best.score * 0.8 ? [best, second] : [best];
  const links = new Map<string, AssistantLink>();
  for (const { chunk } of picked) {
    for (const link of chunk.links ?? []) links.set(link.href, link);
  }

  return {
    text: picked.map(({ chunk }) => chunk.answer).join("\n\n"),
    links: [...links.values()].slice(0, 3),
    context: results.map(({ chunk }) => `${chunk.title}: ${chunk.answer}`).join("\n\n"),
    matched: true,
  };
}

export function suggestFollowUps(exclude: readonly string[] = [], count = 3): string[] {
  const used = new Set(exclude.map((text) => text.toLowerCase()));
  return SUGGESTIONS.filter((suggestion) => !used.has(suggestion.toLowerCase())).slice(
    0,
    count,
  );
}
