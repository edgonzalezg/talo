import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { expenseSamples } from "../data";
import type { Expense, ExpenseState } from "./types";

interface ExpensesState {
  expenses: readonly Expense[];
  add: (expense: Expense) => void;
  setState: (id: string, state: ExpenseState) => void;
}

/** Expenses of the open workspace. */
export const useExpenses = createTenantStore<ExpensesState>(
  (tenantId) => (set) => ({
    expenses: expenseSamples[tenantId],
    add: (expense) =>
      set(({ expenses }) => ({ expenses: [expense, ...expenses] })),
    setState: (id, state) =>
      set(({ expenses }) => ({
        expenses: expenses.map((expense) =>
          expense.id === id ? { ...expense, state } : expense,
        ),
      })),
  }),
);

/** Adds up the expenses in one state. */
export function sumExpenses(expenses: readonly Expense[], state: ExpenseState) {
  return expenses
    .filter((expense) => expense.state === state)
    .reduce((sum, { amount }) => sum + amount, 0);
}
