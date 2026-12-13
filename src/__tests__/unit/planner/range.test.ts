import { describe, expect, it } from "vitest";
import { sampleNow } from "@/shared/lib/clock";
import { eventsByTenant } from "@/features/planner/data";
import { eventsInRange, formatRange, getRange, toLocalIso } from "@/features/planner/model/range";

describe("getRange", () => {
  it("covers the whole month", () => {
    const { start, end } = getRange("dayGridMonth", sampleNow());
    expect(toLocalIso(start)).toBe("2026-12-01T00:00:00");
    expect(toLocalIso(end)).toBe("2027-01-01T00:00:00");
  });

  it("starts weeks on Monday", () => {
    const { start, end } = getRange("timeGridWeek", sampleNow());
    expect(toLocalIso(start)).toBe("2026-12-14T00:00:00");
    expect(toLocalIso(end)).toBe("2026-12-21T00:00:00");
  });
});

describe("formatRange", () => {
  it("shortens ranges inside one month", () => {
    expect(formatRange(getRange("timeGridWeek", sampleNow()))).toBe("Dec 14 – 20");
    expect(formatRange(getRange("timeGridDay", sampleNow()))).toBe("Monday, Dec 14");
  });

  it("names both months when the range crosses them", () => {
    const range = getRange("timeGridWeek", new Date(2026, 11, 30));
    expect(formatRange(range)).toBe("Dec 28 – Jan 3");
  });
});

describe("eventsInRange", () => {
  it("returns the events of the day in order", () => {
    const today = eventsInRange(
      eventsByTenant.northfold,
      getRange("timeGridDay", sampleNow()),
    );
    expect(today.map(({ title }) => title)).toEqual([
      "Winter release review",
      "Harbour & Pine renewal call",
      "Budget draft",
      "Support handover",
    ]);
  });
});
