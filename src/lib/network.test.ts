import { afterEach, describe, expect, it } from "vitest";
import { isLowData } from "./network";

function setConnection(value: unknown) {
  Object.defineProperty(navigator, "connection", { value, configurable: true });
}

describe("isLowData", () => {
  afterEach(() => setConnection(undefined));

  it("is false when the Network Information API is unavailable", () => {
    expect(isLowData()).toBe(false);
  });

  it("is true when the visitor enabled data saver", () => {
    setConnection({ saveData: true, effectiveType: "4g" });
    expect(isLowData()).toBe(true);
  });

  it("is true on 2G connections", () => {
    setConnection({ saveData: false, effectiveType: "slow-2g" });
    expect(isLowData()).toBe(true);
    setConnection({ saveData: false, effectiveType: "2g" });
    expect(isLowData()).toBe(true);
  });

  it("is false on a fast connection", () => {
    setConnection({ saveData: false, effectiveType: "4g" });
    expect(isLowData()).toBe(false);
  });
});
