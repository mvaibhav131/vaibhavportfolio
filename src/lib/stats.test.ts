import { describe, expect, it } from "vitest";
import { getCurrentStack, getTechUsage } from "./stats";

describe("getTechUsage", () => {
  it("counts the projects and roles that use a technology", () => {
    const usage = getTechUsage("typescript");
    expect(usage.projects).toBeGreaterThan(0);
    expect(usage.roles).toBeGreaterThan(0);
  });

  it("flags technologies used in the current role", () => {
    expect(getTechUsage("fastify").current).toBe(true);
  });

  it("reports nothing for a technology that is not used anywhere", () => {
    expect(getTechUsage("not-a-real-tech")).toEqual({
      projects: 0,
      roles: 0,
      current: false,
    });
  });
});

describe("getCurrentStack", () => {
  it("returns the technologies of the present role", () => {
    const current = getCurrentStack();
    expect(current?.company).toBe("Kerv Digital");
    expect(current?.tech).toContain("fastify");
  });
});
