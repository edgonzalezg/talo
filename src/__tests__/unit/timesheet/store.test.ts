import { describe, expect, it } from "vitest";
import { summarizeHours, useTimesheet } from "@/features/timesheet/model/store";

describe("timesheet store", () => {
  it("summarizes billable and total hours and updates entry statuses", () => {
    const store = useTimesheet.forTenant("northfold");
    const before = summarizeHours(store.getState().entries);
    expect(before.total).toBeGreaterThan(before.billable);
    const draft = store.getState().entries.find((item) => item.status === "draft")!;
    store.getState().setStatus(draft.id, "submitted");
    expect(
      store.getState().entries.find((item) => item.id === draft.id)?.status,
    ).toBe("submitted");
  });
});
