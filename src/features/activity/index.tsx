"use client";

import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { SAMPLE_NOW } from "@/shared/lib/clock";
import { downloadBlob } from "@/shared/lib/download";
import { formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { usePeople, useTenant } from "@/shared/tenancy/tenant-context";
import { Avatar } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { Select } from "@/shared/ui/select";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { activities, type KindId, kinds } from "./data";
import { filterActivities, groupByDay, toCsv } from "./model/history";

const kindFilters = [{ value: "all", label: "Everything" }, ...kinds] as const;

/** History of the workspace by day, with filters and a download. */
export function ActivityLog() {
  const { id: tenantId } = useTenant();
  const people = usePeople();
  const [person, setPerson] = useState("all");
  const [kind, setKind] = useState<KindId | "all">("all");

  const visible = filterActivities(activities[tenantId], { person, kind });

  return (
    <Sheet>
      <SheetBar title={`${visible.length} changes`} meta="Last 30 days">
        <Select
          label="Filter by person"
          options={[
            { value: "all", label: "Everyone" },
            ...people.map(({ id, name }) => ({ value: id, label: name })),
          ]}
          value={person}
          onValueChange={setPerson}
          className="w-44"
        />
        <Select
          label="Filter by kind"
          options={kindFilters}
          value={kind}
          onValueChange={setKind}
          className="w-36"
        />
        <Button
          disabled={visible.length === 0}
          onClick={() =>
            downloadBlob(
              new Blob([toCsv(visible)], { type: "text/csv;charset=utf-8" }),
              `activity-${tenantId}.csv`,
            )
          }
        >
          <DownloadSimpleIcon size={16} aria-hidden />
          Download CSV
        </Button>
      </SheetBar>
      {visible.length === 0 && (
        <EmptyState
          title="No changes match"
          description="Pick another person or another kind."
        />
      )}
      {groupByDay(visible).map(({ day, entries }) => (
        <section
          key={day}
          aria-labelledby={`day-${day}`}
          className="grid gap-x-8 border-b border-line p-5 last:border-b-0 sm:grid-cols-[8rem_minmax(0,1fr)]"
        >
          <h3 id={`day-${day}`} className="pt-1.5 text-sm">
            {day === SAMPLE_NOW.slice(0, 10)
              ? "Today"
              : formatDate(day, "EEE, MMM d")}
          </h3>
          <ol className="stagger">
            {entries.map((entry, index) => (
              <li key={entry.id} className="relative flex gap-4 pb-5 last:pb-0">
                {index < entries.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute start-4 top-9 bottom-1 w-px bg-line"
                  />
                )}
                <Avatar name={getPerson(entry.person).name} decorative />
                <p className="min-w-0 flex-1 pt-1.5 text-sm text-ink-muted">
                  <span className="font-medium text-ink">
                    {getPerson(entry.person).name}
                  </span>{" "}
                  {entry.action}
                </p>
                <time
                  dateTime={entry.at}
                  className="pt-1.5 text-sm whitespace-nowrap text-ink-subtle tabular-nums"
                >
                  {formatDate(entry.at, "h:mm a")}
                </time>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </Sheet>
  );
}
