import { describe, expect, it } from "vitest";
import { useLogistics } from "@/features/logistics/model/store";

describe("logistics store", () => {
  it("updates delivery status as milestone stages advance", () => {
    const store = useLogistics.forTenant("northfold");
    const [first] = store.getState().shipments;
    store.getState().setStage(first.id, 2);
    expect(store.getState().shipments[0].status).toBe("customs");
    store.getState().setStage(first.id, 3);
    expect(store.getState().shipments[0].status).toBe("delivered");
  });
});
