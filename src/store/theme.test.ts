import { applyTheme, resolveDark, useThemeStore } from "./theme";

describe("theme", () => {
  beforeEach(() => {
    document.documentElement.className = "";
    delete document.documentElement.dataset.accent;
  });

  it("applies mode and accent to <html>", () => {
    applyTheme("dark", "emerald");
    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement.dataset.accent).toBe("emerald");

    applyTheme("light", "rose");
    expect(document.documentElement).not.toHaveClass("dark");
    expect(document.documentElement.dataset.accent).toBe("rose");
  });

  it("follows the OS preference in system mode", () => {
    const original = window.matchMedia;
    window.matchMedia = ((query: string) =>
      ({ matches: true, media: query }) as MediaQueryList) as typeof original;
    expect(resolveDark("system")).toBe(true);
    expect(resolveDark("light")).toBe(false);
    window.matchMedia = original;
  });

  it("persists the selection through the store", () => {
    useThemeStore.getState().setAccent("amber");
    useThemeStore.getState().setMode("light");
    expect(useThemeStore.getState()).toMatchObject({ accent: "amber", mode: "light" });
    expect(
      JSON.parse(localStorage.getItem("portfolio-theme-v2") ?? "{}").state,
    ).toMatchObject({
      accent: "amber",
      mode: "light",
    });
  });
});
