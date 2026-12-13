import { describe, expect, it } from "vitest";
import { useHelp } from "@/features/help/model/store";

describe("help store", () => {
  it("adds tickets and updates resolution status", () => {
    const store = useHelp.forTenant("northfold");
    const first = store.getState().tickets[0];
    store.getState().setStatus(first.id, "resolved");
    expect(store.getState().tickets[0].status).toBe("resolved");
  });
});
