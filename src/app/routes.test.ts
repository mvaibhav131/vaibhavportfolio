import { describe, expect, it } from "vitest";
import { preloadRoute, retryFailedRoutes } from "./routes";

describe("preloadRoute", () => {
  it("resolves for known pages and for unknown paths (the 404 page)", async () => {
    await expect(preloadRoute("/projects")).resolves.toBeUndefined();
    await expect(preloadRoute("/definitely/not/a/page")).resolves.toBeUndefined();
  });

  it("can be repeated safely", async () => {
    await preloadRoute("/contact");
    retryFailedRoutes();
    await expect(preloadRoute("/contact/")).resolves.toBeUndefined();
  });
});
