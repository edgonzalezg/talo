import { describe, expect, it } from "vitest";
import {
  formatBytes,
  formatCompact,
  formatDate,
  formatDelta,
  formatMoney,
  formatPercent,
} from "@/shared/lib/format";

describe("formatMoney", () => {
  it("shows cents unless asked for whole dollars", () => {
    expect(formatMoney(8640)).toBe("$8,640.00");
    expect(formatMoney(8640.4, { whole: true })).toBe("$8,640");
  });
});

describe("formatDelta", () => {
  it("always shows the direction", () => {
    expect(formatDelta(0.057)).toBe("+5.7%");
    expect(formatDelta(-0.081)).toBe("−8.1%");
    expect(formatDelta(0)).toBe("0.0%");
  });
});

describe("formatBytes", () => {
  it.each([
    [0, "0 B"],
    [999, "999 B"],
    [1500, "1.5 KB"],
    [48_200_000, "48 MB"],
    [1_840_000_000, "1.8 GB"],
  ])("writes %i as %s", (bytes, text) => {
    expect(formatBytes(bytes)).toBe(text);
  });
});

describe("other formats", () => {
  it("writes short counts, ratios and dates", () => {
    expect(formatCompact(12_400)).toBe("12.4K");
    expect(formatPercent(0.238)).toBe("23.8%");
    expect(formatDate("2026-12-14")).toBe("Dec 14, 2026");
  });
});
