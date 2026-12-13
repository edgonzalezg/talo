"use client";

import { CaretLeftIcon, CaretRightIcon, PlusIcon } from "@phosphor-icons/react";
import { format } from "date-fns";
import { sampleNow } from "@/shared/lib/clock";
import { Button } from "@/shared/ui/button";
import { IconButton } from "@/shared/ui/icon-button";
import { Segmented } from "@/shared/ui/segmented";
import { formatRange, type PlannerRange } from "../model/range";
import { type PlannerView, plannerViews } from "../model/types";
import { DateTile } from "./date-tile";

interface PlannerToolbarProps {
  range: PlannerRange;
  view: PlannerView;
  eventCount: number;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewChange: (view: PlannerView) => void;
  onAdd: () => void;
}

/** Shows the visible dates and moves between them. */
export function PlannerToolbar({
  range,
  view,
  eventCount,
  onPrevious,
  onNext,
  onToday,
  onViewChange,
  onAdd,
}: PlannerToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Go to today"
          onClick={onToday}
          className="press rounded-md"
        >
          <DateTile date={sampleNow()} />
        </button>
        <div>
          <p aria-live="polite" className="flex items-baseline gap-2.5">
            <span className="font-display text-lg leading-6 font-title tracking-title">
              {format(range.start, "MMMM yyyy")}
            </span>
            <span className="text-sm text-ink-subtle">
              {eventCount} {eventCount === 1 ? "event" : "events"}
            </span>
          </p>
          <div className="mt-1 flex items-center gap-2 text-sm text-ink-subtle">
            <IconButton
              label="Previous"
              size="icon-sm"
              variant="outline"
              onClick={onPrevious}
            >
              <CaretLeftIcon size={14} />
            </IconButton>
            <span className="min-w-28 text-center tabular-nums">
              {formatRange(range)}
            </span>
            <IconButton
              label="Next"
              size="icon-sm"
              variant="outline"
              onClick={onNext}
            >
              <CaretRightIcon size={14} />
            </IconButton>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Segmented
          label="View"
          value={view}
          onValueChange={onViewChange}
          options={plannerViews}
        />
        <Button variant="primary" onClick={onAdd}>
          <PlusIcon size={16} aria-hidden />
          Add event
        </Button>
      </div>
    </div>
  );
}
