"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { getPerson } from "@/shared/lib/people";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { MenuItem } from "@/shared/ui/menu";
import { Progress } from "@/shared/ui/progress";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Status, type StatusTone } from "@/shared/ui/status";
import { EntryDrawer } from "./components/entry-drawer";
import { weeklyTargetHours } from "./data";
import { summarizeHours, useTimesheet } from "./model/store";
import type { EntryStatus, TimeEntry } from "./model/types";

type StatusFilter = "all" | EntryStatus;

const filters: readonly { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "draft", label: "Draft" },
  { value: "submitted", label: "Submitted" },
  { value: "approved", label: "Approved" },
];

const toneByStatus: Record<EntryStatus, StatusTone> = {
  draft: "neutral",
  submitted: "accent",
  approved: "success",
};

/** Weekly timesheet ledger with approval workflow and capacity progress. */
export function Timesheet() {
  const tenant = useTenant();
  const manager = canManage(tenant.role);
  const { entries, addEntry, setStatus, removeEntry, restoreEntry } = useTimesheet();
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visible = useMemo(
    () =>
      filter === "all"
        ? [...entries]
        : entries.filter((entry) => entry.status === filter),
    [entries, filter],
  );
  const { total, billable } = summarizeHours(entries);

  const handleDelete = (id: string) => {
    const deleted = removeEntry(id);
    if (!deleted) return;
    toast(`Removed ${deleted.hours} h on ${deleted.project}`, {
      action: { label: "Undo", onClick: () => restoreEntry(deleted) },
    });
  };

  const columns: DataTableColumn<TimeEntry>[] = [
    {
      id: "project",
      accessorKey: "project",
      header: "Project",
      cell: ({ row }) => (
        <div className="min-w-0 py-1">
          <p className="truncate font-medium text-ink">{row.original.project}</p>
          <p className="truncate text-xs text-ink-subtle">{row.original.task}</p>
        </div>
      ),
    },
    {
      id: "person",
      accessorFn: (row) => getPerson(row.person).name,
      header: "Person",
    },
    {
      id: "date",
      accessorKey: "date",
      header: "Date",
    },
    {
      id: "status",
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Status tone={toneByStatus[row.original.status]} className="capitalize">
          {row.original.status}
        </Status>
      ),
    },
    {
      id: "hours",
      accessorKey: "hours",
      header: "Hours",
      cell: ({ row }) => (
        <span>
          {row.original.hours.toFixed(1)} h
          {row.original.billable ? "" : " · internal"}
        </span>
      ),
    },
    {
      id: "action",
      header: "",
      enableSorting: false,
      cell: ({ row }) => {
        const entry = row.original;
        if (entry.status === "draft") {
          return (
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setStatus(entry.id, "submitted");
                toast("Submitted entry for approval");
              }}
            >
              Submit
            </Button>
          );
        }
        if (entry.status === "submitted" && manager) {
          return (
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setStatus(entry.id, "approved");
                toast("Approved entry");
              }}
            >
              Approve
            </Button>
          );
        }
        return (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => handleDelete(entry.id)}
          >
            Remove
          </Button>
        );
      },
    },
  ];

  return (
    <Sheet>
      <SheetBar
        title="Week of Dec 14"
        meta={`${total.toFixed(1)} h logged · ${billable.toFixed(1)} h billable`}
      >
        <Segmented
          label="Filter time entries"
          value={filter}
          onValueChange={setFilter}
          options={filters}
        />
        <Button variant="primary" onClick={() => setDrawerOpen(true)}>
          <PlusIcon size={15} aria-hidden />
          Log hours
        </Button>
      </SheetBar>
      <div className="grid divide-y divide-line border-b border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <SheetSection className="py-4">
          <p className="text-xs text-ink-subtle">Logged this week</p>
          <p className="mt-1 font-display text-2xl font-title tracking-title tabular-nums">
            {total.toFixed(1)} h
          </p>
          <p className="mt-0.5 text-xs text-ink-subtle">
            of {weeklyTargetHours} h weekly target
          </p>
        </SheetSection>
        <SheetSection className="py-4">
          <p className="text-xs text-ink-subtle">Billable share</p>
          <p className="mt-1 font-display text-2xl font-title tracking-title tabular-nums">
            {total > 0 ? Math.round((billable / total) * 100) : 0}%
          </p>
          <p className="mt-0.5 text-xs text-ink-subtle tabular-nums">
            {billable.toFixed(1)} h billable
          </p>
        </SheetSection>
        <SheetSection className="flex flex-col justify-center py-4">
          <Progress
            label="Weekly capacity"
            value={total}
            max={weeklyTargetHours}
            valueText={`${Math.min(100, Math.round((total / weeklyTargetHours) * 100))}%`}
            tone={total >= weeklyTargetHours ? "success" : "accent"}
          />
        </SheetSection>
      </div>
      <DataTable
        caption="Weekly timesheet entries"
        columns={columns}
        data={visible}
        getRowId={(row) => row.id}
        numeric={["hours"]}
        secondary={["date"]}
        initialSorting={[{ id: "date", desc: true }]}
        rowMenu={(row) => (
          <>
            {row.status === "draft" && (
              <MenuItem onClick={() => setStatus(row.id, "submitted")}>
                Submit for approval
              </MenuItem>
            )}
            {row.status === "submitted" && manager && (
              <MenuItem onClick={() => setStatus(row.id, "approved")}>
                Approve hours
              </MenuItem>
            )}
            <MenuItem tone="danger" onClick={() => handleDelete(row.id)}>
              Delete entry
            </MenuItem>
          </>
        )}
        empty={
          <EmptyState
            title="No time entries in this view"
            description="Log hours for today or switch back to all entries."
            action={
              <Button variant="outline" onClick={() => setDrawerOpen(true)}>
                Log hours
              </Button>
            }
          />
        }
      />
      <EntryDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onSave={(entry) => {
          addEntry(entry);
          toast(`Logged ${entry.hours} h on ${entry.project}`);
        }}
      />
    </Sheet>
  );
}
