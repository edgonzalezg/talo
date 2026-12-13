import { describe, expect, it } from "vitest";
import { getChannels, getRevenue, periods } from "@/features/analytics/data";

describe("getRevenue", () => {
  it.each(periods)("ends on the sample day for $value", ({ value }) => {
    const points = getRevenue("northfold", value);
    expect(points.at(-1)?.label).toBe("Dec 14");
    expect(points.length).toBeGreaterThan(1);
  });

  it("gives each workspace its own figures", () => {
    expect(getRevenue("northfold", "90d")).toEqual(getRevenue("northfold", "90d"));
    expect(getRevenue("lumen", "90d")).not.toEqual(getRevenue("northfold", "90d"));
  });
});

describe("getChannels", () => {
  it("scales with the period and keeps the order", () => {
    const month = getChannels("northfold", "30d");
    const quarter = getChannels("northfold", "90d");
    expect(quarter.map(({ id }) => id)).toEqual(month.map(({ id }) => id));
    expect(quarter[0].revenue).toBe(month[0].revenue * 3);
  });
});
