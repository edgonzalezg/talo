import { describe, expect, it } from "vitest";
import { activities } from "@/features/activity/data";
import { filterActivities, groupByDay, toCsv } from "@/features/activity/model/history";

const items = activities.northfold;

describe("history", () => {
  it("combines person and kind", () => {
    const found = filterActivities(items, { person: "nadia", kind: "money" });
    expect(found.map(({ id }) => id)).toEqual(["a2", "a9"]);
  });

  it("keeps the order inside each day", () => {
    const [today] = groupByDay(items);
    expect(today.day).toBe("2026-12-14");
    expect(today.entries.map(({ id }) => id)).toEqual(["a1", "a2", "a3"]);
  });

  it("escapes quotes and formulas in the CSV", () => {
    const csv = toCsv([{ ...items[0], action: '=1+1 "x"' }]);
    expect(csv).toContain(`"'=1+1 ""x"""`);
  });
});
