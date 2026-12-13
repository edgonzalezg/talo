export const columns = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress" },
  { id: "review", title: "In review" },
  { id: "done", title: "Done" },
] as const;

export type ColumnId = (typeof columns)[number]["id"];

export interface Card {
  id: string;
  title: string;
  notes: string;
  assignee: string;
  /** ISO date. */
  due: string;
  urgent: boolean;
}

/** Card ids per column, in display order. */
export type BoardOrder = Record<ColumnId, string[]>;
