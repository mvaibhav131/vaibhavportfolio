import type { KnowledgeChunk } from "./knowledge";

const STOPWORDS = new Set(
  "a an and are as at be by can do does for from has have he her him his how i in is it its me my of on or our she so that the their them they this to us was we what when where which who whom why will with you your tell about know please give show".split(
    " ",
  ),
);

/** Expands everyday phrasing into the vocabulary used by the knowledge base. */
const SYNONYMS: Record<string, string[]> = {
  job: ["experience", "work", "career"],
  jobs: ["experience", "work", "career"],
  career: ["experience", "work"],
  company: ["experience", "employer"],
  companies: ["experience", "employer"],
  employer: ["experience", "company"],
  worked: ["experience", "work"],
  tech: ["skills", "stack", "technologies"],
  technology: ["skills", "stack"],
  technologies: ["skills", "stack"],
  stack: ["skills", "technologies"],
  language: ["skills"],
  framework: ["skills"],
  cloud: ["aws", "azure", "serverless", "devops"],
  devops: ["aws", "docker", "cicd"],
  hire: ["availability", "opportunity", "available"],
  hiring: ["availability", "opportunity", "available"],
  freelance: ["availability", "available"],
  available: ["availability", "opportunity"],
  reach: ["contact", "email"],
  email: ["contact"],
  phone: ["contact"],
  linkedin: ["contact"],
  degree: ["education"],
  college: ["education"],
  university: ["education"],
  school: ["education"],
  studied: ["education"],
  study: ["education"],
  certificate: ["certification"],
  course: ["certification"],
  paper: ["publication"],
  research: ["publication"],
  github: ["opensource", "contribution"],
  pr: ["opensource", "pull"],
  contribution: ["opensource"],
  app: ["project"],
  built: ["project", "site"],
  portfolio: ["project", "site"],
  website: ["site"],
  cv: ["resume"],
  city: ["location"],
  based: ["location"],
  live: ["location"],
  pune: ["location"],
  india: ["location"],
  llm: ["ai"],
  genai: ["ai"],
  gpt: ["ai", "openai"],
  chatgpt: ["ai", "openai"],
  agent: ["ai", "agentic"],
  agentic: ["ai", "agent"],
  retrieval: ["rag"],
  mcp: ["ai", "agent"],
  langchain: ["ai", "agent"],
  cursor: ["ai", "copilot"],
  copilot: ["ai", "cursor"],
  lead: ["leadership"],
  leader: ["leadership"],
  mentor: ["leadership", "mentoring"],
  manage: ["leadership"],
  team: ["leadership"],
  architect: ["architecture"],
  design: ["architecture"],
  scalable: ["architecture"],
};

export function tokenize(text: string): string[] {
  const tokens = text.toLowerCase().match(/[a-z0-9+#]+/g) ?? [];
  return tokens
    .filter((token) => !STOPWORDS.has(token))
    .map((token) =>
      token.length > 3 && token.endsWith("s") && !token.endsWith("ss")
        ? token.slice(0, -1)
        : token,
    );
}

function expandQuery(tokens: string[]): Map<string, number> {
  const weights = new Map<string, number>();
  for (const token of tokens) {
    weights.set(token, Math.max(weights.get(token) ?? 0, 1));
    for (const synonym of SYNONYMS[token] ?? []) {
      weights.set(synonym, Math.max(weights.get(synonym) ?? 0, 0.6));
    }
  }
  return weights;
}

interface IndexedChunk {
  chunk: KnowledgeChunk;
  terms: Map<string, number>;
  length: number;
}

export interface SearchIndex {
  docs: IndexedChunk[];
  idf: Map<string, number>;
  avgLength: number;
}

const FIELD_WEIGHTS = { title: 4, keywords: 2, answer: 1 } as const;

export function buildIndex(chunks: readonly KnowledgeChunk[]): SearchIndex {
  const docs: IndexedChunk[] = chunks.map((chunk) => {
    const terms = new Map<string, number>();
    const add = (text: string, weight: number) => {
      for (const token of tokenize(text))
        terms.set(token, (terms.get(token) ?? 0) + weight);
    };
    add(chunk.title, FIELD_WEIGHTS.title);
    add(chunk.keywords ?? "", FIELD_WEIGHTS.keywords);
    add(chunk.answer, FIELD_WEIGHTS.answer);
    const length = [...terms.values()].reduce((sum, value) => sum + value, 0);
    return { chunk, terms, length };
  });

  const documentFrequency = new Map<string, number>();
  for (const doc of docs) {
    for (const term of doc.terms.keys()) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  for (const [term, frequency] of documentFrequency) {
    idf.set(term, Math.log(1 + (docs.length - frequency + 0.5) / (frequency + 0.5)));
  }
  const avgLength =
    docs.reduce((sum, doc) => sum + doc.length, 0) / Math.max(1, docs.length);
  return { docs, idf, avgLength };
}

export interface SearchResult {
  chunk: KnowledgeChunk;
  score: number;
}

/** BM25 ranking over the knowledge base with light synonym expansion. */
export function search(index: SearchIndex, query: string, limit = 4): SearchResult[] {
  const weights = expandQuery(tokenize(query));
  if (weights.size === 0) return [];

  const k1 = 1.4;
  const b = 0.7;
  const results: SearchResult[] = [];

  for (const doc of index.docs) {
    let score = 0;
    for (const [term, queryWeight] of weights) {
      const frequency = doc.terms.get(term);
      if (!frequency) continue;
      const idf = index.idf.get(term) ?? 0;
      const normalised =
        frequency / (frequency + k1 * (1 - b + (b * doc.length) / index.avgLength));
      score += queryWeight * idf * normalised * (k1 + 1);
    }
    if (score > 0) results.push({ chunk: doc.chunk, score });
  }

  return results.sort((a, b2) => b2.score - a.score).slice(0, limit);
}
