import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialEntries } from "../data";
import type { EntryStatus, TimeEntry } from "./types";

interface TimesheetState {
  entries: readonly TimeEntry[];
  /** Adds a newly logged entry to the workspace ledger. */
  addEntry: (entry: TimeEntry) => void;
  /** Updates approval status of one entry. */
  setStatus: (id: string, status: EntryStatus) => void;
  /** Removes an entry and returns it for Undo. */
  removeEntry: (id: string) => TimeEntry | undefined;
  /** Restores a previously deleted entry. */
  restoreEntry: (entry: TimeEntry) => void;
}

/** Sums total and billable hours across a list of entries. */
export function summarizeHours(entries: readonly TimeEntry[]) {
  const total = entries.reduce((sum, entry) => sum + entry.hours, 0);
  const billable = entries
    .filter((entry) => entry.billable)
    .reduce((sum, entry) => sum + entry.hours, 0);
  return { total, billable };
}

/** Workspace-scoped store for weekly time entries. */
export const useTimesheet = createTenantStore<TimesheetState>((tenantId) => (set, get) => ({
  entries: initialEntries[tenantId],
  addEntry: (entry) => set(({ entries }) => ({ entries: [entry, ...entries] })),
  setStatus: (id, status) =>
    set(({ entries }) => ({
      entries: entries.map((entry) =>
        entry.id === id ? { ...entry, status } : entry,
      ),
    })),
  removeEntry: (id) => {
    const target = get().entries.find((entry) => entry.id === id);
    if (!target) return undefined;
    set(({ entries }) => ({
      entries: entries.filter((entry) => entry.id !== id),
    }));
    return target;
  },
  restoreEntry: (entry) =>
    set(({ entries }) => ({ entries: [entry, ...entries] })),
}));
