"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { PickList } from "@/shared/ui/pick-list";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { SplitView } from "@/shared/ui/split-view";
import { Status, type StatusTone } from "@/shared/ui/status";
import { GoalDetail } from "./components/goal-detail";
import { GoalDrawer } from "./components/goal-drawer";
import { getGoalCompletion, useGoals } from "./model/store";
import { goalStates, type GoalStatus } from "./model/types";

const filters = [{ value: "all", label: "All" }, ...goalStates] as const;

const tones: Record<GoalStatus, StatusTone> = {
  "on-track": "accent",
  "at-risk": "warning",
  completed: "success",
};

/** Goals of the quarter beside the results of the open one. */
export function Goals() {
  const { goals, addGoal, removeGoal, restoreGoal } = useGoals();
  const [filter, setFilter] = useState<GoalStatus | "all">("all");
  const [selectedId, setSelectedId] = useState(goals[0]?.id);
  const [showDetail, setShowDetail] = useState(false);
  const [adding, setAdding] = useState(false);

  const visible = goals.filter(
    ({ status }) => filter === "all" || status === filter,
  );
  const active = visible.find(({ id }) => id === selectedId) ?? visible[0];
  const atRisk = goals.filter(({ status }) => status === "at-risk").length;

  const open = (id: string) => {
    setSelectedId(id);
    setShowDetail(true);
  };

  return (
    <Sheet>
      <SheetBar
        title={`${goals.length} ${goals.length === 1 ? "goal" : "goals"}`}
        meta={atRisk > 0 ? `${atRisk} at risk` : undefined}
      >
        <Segmented
          label="State"
          value={filter}
          onValueChange={setFilter}
          options={filters}
        />
        <Button variant="primary" onClick={() => setAdding(true)}>
          <PlusIcon size={16} aria-hidden />
          New goal
        </Button>
      </SheetBar>
      {active ? (
        <SplitView
          showDetail={showDetail}
          list={
            <PickList
              label="Goals"
              items={visible}
              selectedId={active.id}
              onSelect={open}
              renderItem={(goal) => (
                <span className="grid gap-1">
                  <span className="font-medium text-ink">{goal.title}</span>
                  <span className="flex items-center justify-between gap-2 text-xs text-ink-subtle tabular-nums">
                    <Status tone={tones[goal.status]}>
                      {goalStates.find(({ value }) => value === goal.status)?.label}
                    </Status>
                    {getGoalCompletion(goal)}%
                  </span>
                </span>
              )}
            />
          }
          detail={
            <GoalDetail
              goal={active}
              onBack={() => setShowDetail(false)}
              onDelete={() => {
                removeGoal(active.id);
                setShowDetail(false);
                toast(`Deleted "${active.title}"`, {
                  action: { label: "Undo", onClick: () => restoreGoal(active) },
                });
              }}
            />
          }
        />
      ) : (
        <EmptyState
          title="No goals here"
          description="Nothing has this state right now."
          action={
            filter !== "all" && (
              <Button onClick={() => setFilter("all")}>Show all goals</Button>
            )
          }
        />
      )}
      <GoalDrawer
        open={adding}
        onOpenChange={setAdding}
        onSave={(goal) => {
          addGoal(goal);
          setFilter("all");
          open(goal.id);
          toast(`Created "${goal.title}"`);
        }}
      />
    </Sheet>
  );
}
