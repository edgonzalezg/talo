import { beforeEach, describe, expect, it } from "vitest";
import { getLook, initialPreferences, usePreferences } from "@/shared/theme/preferences";

beforeEach(() => usePreferences.setState(initialPreferences));

describe("usePreferences", () => {
  it("sets and clears a single override", () => {
    const { setOverride } = usePreferences.getState();
    setOverride("northfold", "corners", "round");
    setOverride("northfold", "shadows", "flat");
    setOverride("northfold", "corners", null);
    expect(getLook(usePreferences.getState(), "northfold").overrides).toEqual({
      shadows: "flat",
    });
  });

  it("drops the overrides when the theme changes", () => {
    const { setOverride, setTheme } = usePreferences.getState();
    setOverride("northfold", "borders", "heavy");
    setTheme("northfold", "ink");
    expect(getLook(usePreferences.getState(), "northfold")).toEqual({
      theme: "ink",
      overrides: {},
    });
  });

  it("changes the look of one workspace only", () => {
    const before = getLook(usePreferences.getState(), "lumen");
    usePreferences.getState().setTheme("northfold", "ink");
    expect(getLook(usePreferences.getState(), "lumen")).toEqual(before);
  });
});
