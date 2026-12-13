"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/ui/button";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { EntryDrawer } from "./components/entry-drawer";
import { EntryTable } from "./components/entry-table";
import { summarizeHours, useTimesheet } from "./model/store";
import { type EntryStatus, entryStates } from "./model/types";

const filters = [{ value: "all", label: "All" }, ...entryStates] as const;

/** Hours of the week with their approval and a form to log more. */
export function Timesheet() {
  const { entries, addEntry } = useTimesheet();
  const [filter, setFilter] = useState<EntryStatus | "all">("all");
  const [adding, setAdding] = useState(false);
  const { total, billable } = summarizeHours(entries);

  return (
    <Sheet>
      <SheetBar
        title={`${total.toFixed(1)} hours this week`}
        meta={`${billable.toFixed(1)} billable`}
      >
        <Segmented
          label="State"
          value={filter}
          onValueChange={setFilter}
          options={filters}
        />
        <Button variant="primary" onClick={() => setAdding(true)}>
          <PlusIcon size={16} aria-hidden />
          Log hours
        </Button>
      </SheetBar>
      <EntryTable
        entries={entries.filter(
          ({ status }) => filter === "all" || status === filter,
        )}
      />
      <EntryDrawer
        open={adding}
        onOpenChange={setAdding}
        onSave={(entry) => {
          addEntry(entry);
          setFilter("all");
          toast(`Logged ${entry.hours} h on ${entry.project}`);
        }}
      />
    </Sheet>
  );
}
