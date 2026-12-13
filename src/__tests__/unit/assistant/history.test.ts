import { describe, expect, it } from "vitest";
import { groupThreads } from "@/features/assistant/model/history";

const threads = [
  { id: "a", title: "Late invoices", startedAt: "2026-12-14T09:00:00", messages: [] },
  { id: "b", title: "Team offsite", startedAt: "2026-12-13T23:00:00", messages: [] },
  { id: "c", title: "Old invoices", startedAt: "2026-11-02T09:00:00", messages: [] },
];

describe("groupThreads", () => {
  it("groups by calendar day and drops the empty groups", () => {
    expect(groupThreads(threads, "").map(({ title }) => title)).toEqual([
      "Today",
      "Yesterday",
      "Older",
    ]);
  });

  it("keeps only the titles that match", () => {
    const found = groupThreads(threads, "INVOICES").flatMap((group) => group.threads);
    expect(found.map(({ id }) => id)).toEqual(["a", "c"]);
  });
});
