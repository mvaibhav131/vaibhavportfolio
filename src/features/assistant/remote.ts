export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export const AI_ENDPOINT: string = import.meta.env.VITE_AI_ENDPOINT ?? "";
export const isRemoteEnabled = AI_ENDPOINT.length > 0;

interface StreamOptions {
  endpoint?: string;
  messages: ChatTurn[];
  context: string;
  signal?: AbortSignal;
  onToken: (token: string) => void;
}

/** Extracts the text delta from Workers AI (`response`) or OpenAI-compatible (`choices[].delta`) chunks. */
export function parseStreamLine(line: string): { token?: string; done?: boolean } {
  const trimmed = line.trim();
  if (!trimmed.startsWith("data:")) return {};
  const payload = trimmed.slice(5).trim();
  if (payload === "[DONE]") return { done: true };
  try {
    const json = JSON.parse(payload) as {
      response?: string;
      choices?: Array<{ delta?: { content?: string } }>;
    };
    const token = json.response ?? json.choices?.[0]?.delta?.content;
    return token ? { token } : {};
  } catch {
    return {};
  }
}

/** Streams an answer from the optional AI proxy. Throws on any transport or HTTP error. */
export async function streamRemoteAnswer({
  endpoint = AI_ENDPOINT,
  messages,
  context,
  signal,
  onToken,
}: StreamOptions): Promise<string> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, context }),
    signal,
  });
  if (!response.ok || !response.body)
    throw new Error(`AI endpoint responded with ${response.status}`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let full = "";

  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      const { token, done: finished } = parseStreamLine(line);
      if (token) {
        full += token;
        onToken(token);
      }
      if (finished) return full;
    }
  }
  if (!full) throw new Error("AI endpoint returned an empty response");
  return full;
}
