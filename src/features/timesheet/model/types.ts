export const entryStates = [
  { value: "draft", label: "Draft" },
  { value: "submitted", label: "Submitted" },
  { value: "approved", label: "Approved" },
] as const;

export type EntryStatus = (typeof entryStates)[number]["value"];

/** Single logged time block tied to a person and project. */
export interface TimeEntry {
  id: string;
  person: string;
  project: string;
  task: string;
  date: string;
  hours: number;
  billable: boolean;
  status: EntryStatus;
}
