export type EntryStatus = "draft" | "submitted" | "approved";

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
