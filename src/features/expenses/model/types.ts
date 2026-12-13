export const categories = [
  { value: "travel", label: "Travel" },
  { value: "meals", label: "Meals" },
  { value: "software", label: "Software" },
  { value: "materials", label: "Materials" },
  { value: "office", label: "Office" },
] as const;

export type CategoryId = (typeof categories)[number]["value"];

export const states = [
  { value: "waiting", label: "Waiting" },
  { value: "approved", label: "Approved" },
  { value: "declined", label: "Declined" },
] as const;

export type ExpenseState = (typeof states)[number]["value"];

/** Something a person paid for and wants back. */
export interface Expense {
  id: string;
  what: string;
  /** Id of the person who paid. */
  person: string;
  category: CategoryId;
  /** Dollars. */
  amount: number;
  /** Local ISO date. */
  date: string;
  state: ExpenseState;
}
