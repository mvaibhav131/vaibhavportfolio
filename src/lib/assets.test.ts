import { describe, expect, it, vi } from "vitest";

vi.mock("virtual:poster-webp", () => ({
  default: ["both.webp", "both-640.webp", "single.webp"],
}));

const { posterSource } = await import("./assets");

describe("posterSource", () => {
  it("falls back to the original file when no WebP was generated", () => {
    expect(posterSource("legacy.png")).toEqual({ src: "/project-posters/legacy.png" });
  });

  it("prefers WebP and offers a phone-sized variant when both exist", () => {
    const poster = posterSource("both.png");
    expect(poster.src).toBe("/project-posters/both.webp");
    expect(poster.srcSet).toBe(
      "/project-posters/both-640.webp 640w, /project-posters/both.webp 1200w",
    );
  });

  it("uses a single WebP when there is no small variant", () => {
    expect(posterSource("single.jpg")).toEqual({ src: "/project-posters/single.webp" });
  });
});
