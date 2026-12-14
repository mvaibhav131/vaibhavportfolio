import { TechGlyph } from "@/components/ui/Tech";
import { getTech } from "@/data/tech";

const ids = [
  "openai",
  "claude",
  "gemini",
  "deepseek",
  "openrouter",
  "langchain",
  "langgraph",
  "mcp",
  "rag",
  "pgvector",
  "cursor",
  "copilot",
  "claudecode",
] as const;

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-3 pr-3"
      aria-hidden={hidden || undefined}
    >
      {ids.map((id) => (
        <li
          key={id}
          className="flex items-center gap-2 rounded-full border border-border bg-surface-2/50 py-1.5 pr-3.5 pl-2.5 text-sm whitespace-nowrap text-muted"
        >
          <TechGlyph id={id} size={18} />
          {getTech(id).label}
        </li>
      ))}
    </ul>
  );
}

/** Endless, hover-pausable strip of the AI tools and concepts I work with. */
export function AiMarquee() {
  return (
    <div className="group mt-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
