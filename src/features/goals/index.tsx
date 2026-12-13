"use client";

import { PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { getPerson } from "@/shared/lib/people";
import { Avatar } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { PickList } from "@/shared/ui/pick-list";
import { Progress } from "@/shared/ui/progress";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Slider } from "@/shared/ui/slider";
import { BackButton, SplitView } from "@/shared/ui/split-view";
import { Status, type StatusTone } from "@/shared/ui/status";
import { Stepper } from "@/shared/ui/stepper";
import { GoalDrawer } from "./components/goal-drawer";
import { goalStages } from "./data";
import { getGoalCompletion, useGoals } from "./model/store";
import type { GoalStatus } from "./model/types";

type StatusFilter = "all" | GoalStatus;

const statusFilters: readonly { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "on-track", label: "On track" },
  { value: "at-risk", label: "At risk" },
  { value: "completed", label: "Completed" },
];

const toneByStatus: Record<GoalStatus, StatusTone> = {
  "on-track": "accent",
  "at-risk": "warning",
  completed: "success",
};

const labelByStatus: Record<GoalStatus, string> = {
  "on-track": "On track",
  "at-risk": "At risk",
  completed: "Completed",
};

/** Objectives and key results workspace with live progress sliders. */
export function Goals() {
  const { goals, setResultProgress, setStage, addGoal, removeGoal, restoreGoal } =
    useGoals();
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(goals[0]?.id ?? null);
  const [showDetail, setShowDetail] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visible =
    filter === "all" ? goals : goals.filter((goal) => goal.status === filter);
  const active =
    visible.find((goal) => goal.id === selectedId) ?? visible[0] ?? null;

  const handleDelete = (goalId: string) => {
    const deleted = removeGoal(goalId);
    if (!deleted) return;
    setShowDetail(false);
    toast(`Removed "${deleted.title}"`, {
      action: {
        label: "Undo",
        onClick: () => restoreGoal(deleted),
      },
    });
  };

  const overall =
    goals.length > 0
      ? Math.round(
          goals.reduce((sum, goal) => sum + getGoalCompletion(goal), 0) /
            goals.length,
        )
      : 0;

  return (
    <Sheet>
      <SheetBar
        title="Objectives"
        meta={`${goals.length} tracked · ${overall}% average`}
      >
        <Segmented
          label="Filter goals by status"
          value={filter}
          onValueChange={setFilter}
          options={statusFilters}
        />
        <Button variant="primary" onClick={() => setDrawerOpen(true)}>
          <PlusIcon size={15} aria-hidden />
          New goal
        </Button>
      </SheetBar>
      <SplitView
        showDetail={showDetail}
        list={
          visible.length === 0 ? (
            <EmptyState
              title="No goals match this filter"
              description="Switch back to all goals or define a new quarterly objective."
              action={
                <Button variant="outline" onClick={() => setFilter("all")}>
                  Show all goals
                </Button>
              }
            />
          ) : (
            <PickList
              label="Objectives"
              items={visible}
              selectedId={active?.id}
              onSelect={(id) => {
                setSelectedId(id);
                setShowDetail(true);
              }}
              renderItem={(goal) => {
                const completion = getGoalCompletion(goal);
                return (
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium text-ink">{goal.title}</span>
                      <span className="shrink-0 text-xs tabular-nums text-ink-subtle">
                        {completion}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <Status tone={toneByStatus[goal.status]}>
                        {labelByStatus[goal.status]}
                      </Status>
                      <span className="text-ink-subtle">{goal.quarter}</span>
                    </div>
                  </div>
                );
              }}
            />
          )
        }
        detail={
          active ? (
            <div className="flex min-w-0 flex-col">
              <SheetSection className="border-b border-line">
                <BackButton onClick={() => setShowDetail(false)}>
                  All goals
                </BackButton>
                <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <Status tone={toneByStatus[active.status]} className="text-xs">
                      {labelByStatus[active.status]} · {active.quarter}
                    </Status>
                    <h2 className="text-xl">{active.title}</h2>
                    <p className="max-w-2xl text-sm text-ink-subtle">
                      {active.summary}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(active.id)}
                  >
                    <TrashIcon size={14} aria-hidden />
                    Remove
                  </Button>
                </div>
                <div className="mt-4 flex items-center gap-2.5 text-sm text-ink-muted">
                  <Avatar name={getPerson(active.owner).name} size="sm" />
                  <span>{getPerson(active.owner).name}</span>
                  <span className="text-ink-subtle">
                    · {getPerson(active.owner).title}
                  </span>
                </div>
                <div className="mt-5">
                  <Progress
                    label="Overall completion"
                    value={getGoalCompletion(active)}
                    tone={
                      active.status === "completed"
                        ? "success"
                        : active.status === "at-risk"
                          ? "warning"
                          : "accent"
                    }
                  />
                </div>
              </SheetSection>
              <SheetSection
                title="Milestone stage"
                className="border-b border-line"
              >
                <Stepper
                  steps={goalStages}
                  current={active.stage}
                  onStepClick={(stage) => setStage(active.id, stage)}
                />
              </SheetSection>
              <SheetSection title="Key results">
                <div className="space-y-5">
                  {active.results.map((result) => (
                    <div
                      key={result.id}
                      className="border-b border-line-faint pb-4 last:border-b-0 last:pb-0"
                    >
                      <Slider
                        label={result.label}
                        value={result.progress}
                        onValueChange={(value) =>
                          setResultProgress(active.id, result.id, value)
                        }
                        valueText={`${result.progress}% · target ${result.target}`}
                      />
                    </div>
                  ))}
                </div>
              </SheetSection>
            </div>
          ) : (
            <EmptyState
              title="Select a goal"
              description="Pick an objective from the list to inspect its milestones and key results."
            />
          )
        }
      />
      <GoalDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onSave={(goal) => {
          addGoal(goal);
          setSelectedId(goal.id);
          setShowDetail(true);
          toast(`Created "${goal.title}"`);
        }}
      />
    </Sheet>
  );
}
