import { describe, expect, it } from "vitest";
import type { Metric } from "@/features/overview/data";
import { compareMetric, formatChange, formatMetric } from "@/features/overview/model/metric";

const metric: Metric = {
  id: "sample",
  label: "Sample",
  format: "number",
  current: 110,
  previous: 100,
  trend: [1, 2],
};

describe("compareMetric", () => {
  it("treats growth as an improvement by default", () => {
    const { change, improved } = compareMetric(metric);
    expect(change).toBeCloseTo(0.1);
    expect(improved).toBe(true);
  });

  it("treats growth as a setback when lower is better", () => {
    expect(compareMetric({ ...metric, lowerIsBetter: true }).improved).toBe(false);
  });

  it("gives no verdict when nothing changed or there is no baseline", () => {
    expect(compareMetric({ ...metric, current: 100 }).improved).toBeNull();
    expect(compareMetric({ ...metric, previous: 0 }).improved).toBeNull();
  });
});

describe("formatChange", () => {
  it("shows relative change for amounts", () => {
    expect(formatChange(metric)).toBe("+10.0%");
  });

  it("shows points for percentages", () => {
    const rate: Metric = { ...metric, format: "percent", current: 0.019, previous: 0.022 };
    expect(formatChange(rate)).toBe("−0.3 pt");
  });
});

describe("formatMetric", () => {
  it("uses the unit of the metric", () => {
    expect(formatMetric(84210, "money")).toBe("$84,210");
    expect(formatMetric(0.238, "percent")).toBe("23.8%");
    expect(formatMetric(1284, "number")).toBe("1,284");
  });
});
