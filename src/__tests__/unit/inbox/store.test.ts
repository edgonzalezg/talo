import { describe, expect, it } from "vitest";
import { searchThreads, useInbox } from "@/features/inbox/model/store";

describe("inbox", () => {
  it("moves an answered conversation to the top", () => {
    const store = useInbox.forTenant("northfold");
    store.getState().reply("m4", {
      id: "new",
      from: "Maren Holt",
      at: "2026-12-14T10:20:00",
      body: "It is planned for January.",
      sent: true,
    });
    const [first] = store.getState().threads;
    expect(first.id).toBe("m4");
    expect(first.messages).toHaveLength(2);
  });

  it("searches inside the messages", () => {
    const { threads } = useInbox.forTenant("northfold").getState();
    expect(searchThreads(threads, "po-7718").map(({ id }) => id)).toEqual(["m1"]);
  });
});
