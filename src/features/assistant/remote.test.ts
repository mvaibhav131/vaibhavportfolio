import { parseStreamLine, streamRemoteAnswer } from "./remote";

function sseResponse(lines: string[], status = 200): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      for (const line of lines) controller.enqueue(encoder.encode(line));
      controller.close();
    },
  });
  return new Response(stream, { status });
}

describe("parseStreamLine", () => {
  it("reads Workers AI chunks", () => {
    expect(parseStreamLine('data: {"response":"Hi"}')).toEqual({ token: "Hi" });
  });

  it("reads OpenAI-compatible chunks", () => {
    expect(parseStreamLine('data: {"choices":[{"delta":{"content":"Yo"}}]}')).toEqual({
      token: "Yo",
    });
  });

  it("detects the end marker and ignores noise", () => {
    expect(parseStreamLine("data: [DONE]")).toEqual({ done: true });
    expect(parseStreamLine(": keep-alive")).toEqual({});
    expect(parseStreamLine("data: not-json")).toEqual({});
  });
});

describe("streamRemoteAnswer", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("streams tokens split across network chunks", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          sseResponse([
            'data: {"response":"Hel',
            'lo"}\ndata: {"response":" world"}\n',
            "data: [DONE]\n",
          ]),
        ),
    );
    const tokens: string[] = [];
    const text = await streamRemoteAnswer({
      endpoint: "https://example.test/chat",
      messages: [{ role: "user", content: "hi" }],
      context: "ctx",
      onToken: (token) => tokens.push(token),
    });
    expect(text).toBe("Hello world");
    expect(tokens).toEqual(["Hello", " world"]);
  });

  it("throws on HTTP errors so the UI can fall back to local answers", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(sseResponse([], 502)));
    await expect(
      streamRemoteAnswer({
        endpoint: "https://example.test/chat",
        messages: [{ role: "user", content: "hi" }],
        context: "",
        onToken: () => {},
      }),
    ).rejects.toThrow(/502/);
  });
});
