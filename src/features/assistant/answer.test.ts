import { profile } from "@/data/profile";
import { answerLocally, suggestFollowUps } from "./answer";

describe("answerLocally", () => {
  it("answers tech stack questions from the skills data", () => {
    const answer = answerLocally("What technologies does he use?");
    expect(answer.matched).toBe(true);
    expect(answer.text).toMatch(/React/);
    expect(answer.text).toMatch(/Node\.js/);
  });

  it("returns contact details with an email link", () => {
    const answer = answerLocally("How can I reach him?");
    expect(answer.text).toContain(profile.email);
    expect(answer.links.some((link) => link.href === `mailto:${profile.email}`)).toBe(
      true,
    );
  });

  it("understands hiring intent through synonyms", () => {
    const answer = answerLocally("Is he available for freelance work?");
    expect(answer.text).toMatch(/opportunit/i);
  });

  it("finds a project by name", () => {
    const answer = answerLocally("Tell me about the UKRI project");
    expect(answer.text).toMatch(/UKRI/);
    expect(answer.links.some((link) => link.href === "/projects")).toBe(true);
  });

  it("answers agentic AI questions", () => {
    const answer = answerLocally("Does he work with AI agents, RAG and MCP?");
    expect(answer.matched).toBe(true);
    expect(answer.text).toMatch(/RAG/);
    expect(answer.text).toMatch(/MCP/);
  });

  it("knows which AI coding tools he uses", () => {
    const answer = answerLocally("Which AI tools does he use at work? Cursor?");
    expect(answer.text).toMatch(/Cursor/);
  });

  it("covers Azure, not just AWS, for cloud questions", () => {
    const answer = answerLocally("Which cloud platforms does he work with?");
    expect(answer.text).toMatch(/Azure/);
    expect(answer.text).toMatch(/AWS/);
  });

  it("describes UKRI with TypeScript, Azure and Bamboo", () => {
    const answer = answerLocally("Tell me about the UKRI project");
    expect(answer.text).toMatch(/TypeScript/);
    expect(answer.text).toMatch(/Azure/);
    expect(answer.text).toMatch(/Bamboo/);
  });

  it("greets without searching the knowledge base", () => {
    const answer = answerLocally("hello");
    expect(answer.matched).toBe(true);
    expect(answer.text).toMatch(/assistant/i);
  });

  it("admits when it has no relevant answer", () => {
    const answer = answerLocally("what is the airspeed velocity of an unladen swallow");
    expect(answer.matched).toBe(false);
    expect(answer.text).toContain(profile.email);
  });
});

describe("suggestFollowUps", () => {
  it("does not repeat questions that were already asked", () => {
    const asked = ["What is Vaibhav's tech stack?"];
    expect(suggestFollowUps(asked, 8)).not.toContain(asked[0]);
  });
});
