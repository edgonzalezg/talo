"use client";

import { getPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { SheetSection } from "@/shared/ui/sheet";
import { Slider } from "@/shared/ui/slider";
import { BackButton } from "@/shared/ui/split-view";
import { Stepper } from "@/shared/ui/stepper";
import { goalStages } from "../data";
import { useGoals } from "../model/store";
import type { Goal } from "../model/types";

interface GoalDetailProps {
  goal: Goal;
  onBack: () => void;
  onDelete: () => void;
}

/** One goal with its stage and a slider for each key result. */
export function GoalDetail({ goal, onBack, onDelete }: GoalDetailProps) {
  const setStage = useGoals((state) => state.setStage);
  const setResultProgress = useGoals((state) => state.setResultProgress);

  return (
    <div className="min-w-0 divide-y divide-line">
      <SheetSection className="space-y-5">
        <BackButton onClick={onBack}>All goals</BackButton>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl">{goal.title}</h2>
            <p className="mt-1 max-w-prose text-sm text-ink-muted">
              {goal.summary}
            </p>
            <p className="mt-2 text-sm text-ink-subtle">
              {getPerson(goal.owner).name}, {goal.quarter}
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onDelete}>
            Delete
          </Button>
        </div>
        <Stepper
          steps={goalStages}
          current={goal.stage}
          onStepClick={(stage) => setStage(goal.id, stage)}
        />
      </SheetSection>
      <SheetSection title="Key results">
        <ul className="divide-y divide-line-faint">
          {goal.results.map(({ id, label, target, progress }) => (
            <li
              key={id}
              className="grid gap-x-6 gap-y-2 py-3 text-sm first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_12rem_3rem] md:items-center"
            >
              <div>
                <p className="font-medium">{label}</p>
                <p className="text-xs text-ink-subtle">Target {target}</p>
              </div>
              <Slider
                hideHeader
                label={label}
                value={progress}
                onValueChange={(value) => setResultProgress(goal.id, id, value)}
                valueText={`${progress}%`}
              />
              <p className="text-ink-muted tabular-nums md:text-end">{progress}%</p>
            </li>
          ))}
        </ul>
      </SheetSection>
    </div>
  );
}
