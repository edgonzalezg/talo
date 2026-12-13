import { beforeEach, describe, expect, it } from "vitest";
import { getLook, initialPreferences, usePreferences } from "@/shared/theme/preferences";

beforeEach(() => usePreferences.setState(initialPreferences));

describe("usePreferences", () => {
  it("sets and clears a single override", () => {
    const { setOverride } = usePreferences.getState();
    setOverride("talo", "corners", "round");
    setOverride("talo", "shadows", "flat");
    setOverride("talo", "corners", null);
    expect(getLook(usePreferences.getState(), "talo").overrides).toEqual({
      shadows: "flat",
    });
  });

  it("drops the overrides when the theme changes", () => {
    const { setOverride, setTheme } = usePreferences.getState();
    setOverride("talo", "borders", "heavy");
    setTheme("talo", "ink");
    expect(getLook(usePreferences.getState(), "talo")).toEqual({
      theme: "ink",
      overrides: {},
    });
  });

  it("changes the look of one workspace only", () => {
    const before = getLook(usePreferences.getState(), "lumen");
    usePreferences.getState().setTheme("talo", "ink");
    expect(getLook(usePreferences.getState(), "lumen")).toEqual(before);
  });
});
