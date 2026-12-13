import { expect, it } from "vitest";
import { sumExpenses, useExpenses } from "@/features/expenses/model/store";

it("moves the amount from waiting to approved", () => {
  const store = useExpenses.forTenant("northfold");
  const before = store.getState().expenses;
  store.getState().setState("e3", "approved");
  const after = store.getState().expenses;
  expect(sumExpenses(before, "waiting") - sumExpenses(after, "waiting")).toBeCloseTo(240);
  expect(sumExpenses(after, "approved") - sumExpenses(before, "approved")).toBeCloseTo(240);
});
