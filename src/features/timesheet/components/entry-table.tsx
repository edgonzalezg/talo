"use client";

import { toast } from "sonner";
import { formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { MenuItem } from "@/shared/ui/menu";
import { Status, type StatusTone } from "@/shared/ui/status";
import { useTimesheet } from "../model/store";
import { type EntryStatus, entryStates, type TimeEntry } from "../model/types";

const tones: Record<EntryStatus, StatusTone> = {
  draft: "neutral",
  submitted: "accent",
  approved: "success",
};

/** Returns the actions on an entry, each one with Undo. */
function useEntryActions() {
  const setStatus = useTimesheet((state) => state.setStatus);
  const removeEntry = useTimesheet((state) => state.removeEntry);
  const restoreEntry = useTimesheet((state) => state.restoreEntry);
  return {
    move: ({ id, project, status }: TimeEntry, next: EntryStatus) => {
      setStatus(id, next);
      toast(`${project} ${next}`, {
        action: { label: "Undo", onClick: () => setStatus(id, status) },
      });
    },
    remove: (entry: TimeEntry) => {
      removeEntry(entry.id);
      toast(`Deleted ${entry.hours} h on ${entry.project}`, {
        action: { label: "Undo", onClick: () => restoreEntry(entry) },
      });
    },
  };
}

/** State of an entry, or the button that moves it forward. */
function EntryState({ entry }: { entry: TimeEntry }) {
  const manager = canManage(useTenant().role);
  const { move } = useEntryActions();

  if (entry.status === "draft") {
    return (
      <Button
        size="sm"
        aria-label={`Submit ${entry.task}`}
        onClick={() => move(entry, "submitted")}
      >
        Submit
      </Button>
    );
  }
  if (entry.status === "submitted" && manager) {
    return (
      <Button
        size="sm"
        aria-label={`Approve ${entry.task}`}
        onClick={() => move(entry, "approved")}
      >
        Approve
      </Button>
    );
  }
  return (
    <Status tone={tones[entry.status]}>
      {entryStates.find(({ value }) => value === entry.status)?.label}
    </Status>
  );
}

const columns: DataTableColumn<TimeEntry>[] = [
  {
    accessorKey: "task",
    header: "Task",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="font-medium text-ink">{row.original.task}</span>
    ),
  },
  { accessorKey: "project", header: "Project", sortFn: "text" },
  {
    id: "person",
    accessorFn: ({ person }) => getPerson(person).name,
    header: "Person",
    sortFn: "text",
  },
  {
    accessorKey: "date",
    header: "Date",
    sortFn: "text",
    cell: ({ row }) => formatDate(row.original.date, "MMM d"),
  },
  {
    accessorKey: "hours",
    header: "Hours",
    sortFn: "basic",
    cell: ({ row }) => row.original.hours.toFixed(1),
  },
  {
    accessorKey: "status",
    header: "State",
    sortFn: "text",
    cell: ({ row }) => <EntryState entry={row.original} />,
  },
];

/** Logged hours with the answer each entry got. */
export function EntryTable({ entries }: { entries: TimeEntry[] }) {
  const manager = canManage(useTenant().role);
  const { move, remove } = useEntryActions();

  return (
    <DataTable
      caption="Logged hours"
      columns={columns}
      data={entries}
      getRowId={({ id }) => id}
      numeric={["hours", "status"]}
      secondary={["project", "person", "date"]}
      initialSorting={[{ id: "date", desc: true }]}
      rowMenu={(entry) => (
        <>
          {entry.status === "draft" && (
            <MenuItem onClick={() => move(entry, "submitted")}>Submit</MenuItem>
          )}
          {entry.status === "submitted" && manager && (
            <MenuItem onClick={() => move(entry, "approved")}>Approve</MenuItem>
          )}
          <MenuItem tone="danger" onClick={() => remove(entry)}>
            Delete
          </MenuItem>
        </>
      )}
      empty={
        <EmptyState
          title="No hours here"
          description="Nothing has this state right now."
        />
      }
    />
  );
}
