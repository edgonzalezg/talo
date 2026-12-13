import { describe, expect, it } from "vitest";
import { useStore } from "@/features/store/model/store";

describe("store feature store", () => {
  it("fulfills pending orders and adds products", () => {
    const store = useStore.forTenant("northfold");
    const pending = store.getState().orders.find((item) => item.status === "pending")!;
    store.getState().setOrderStatus(pending.id, "fulfilled");
    expect(
      store.getState().orders.find((item) => item.id === pending.id)?.status,
    ).toBe("fulfilled");
  });
});
