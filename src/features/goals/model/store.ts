import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialGoals } from "../data";
import type { Goal, GoalStatus } from "./types";

interface GoalsState {
  goals: readonly Goal[];
  /** Updates progress for one key result and recalculates goal status. */
  setResultProgress: (goalId: string, resultId: string, progress: number) => void;
  /** Moves a goal to a different milestone stage. */
  setStage: (goalId: string, stage: number) => void;
  /** Adds a new objective to the top of the workspace list. */
  addGoal: (goal: Goal) => void;
  /** Removes a goal by id and returns the deleted item for Undo. */
  removeGoal: (goalId: string) => Goal | undefined;
  /** Restores a previously deleted goal. */
  restoreGoal: (goal: Goal) => void;
}

/** Computes the rounded average completion across a goal's key results. */
export function getGoalCompletion(goal: Goal) {
  if (goal.results.length === 0) return 0;
  const total = goal.results.reduce((sum, item) => sum + item.progress, 0);
  return Math.round(total / goal.results.length);
}

/** Derives status from average progress and stage. */
function deriveStatus(completion: number, current: GoalStatus): GoalStatus {
  if (completion >= 100) return "completed";
  if (completion < 60 && current !== "completed") return "at-risk";
  return "on-track";
}

/** Workspace-scoped store for quarterly goals and key results. */
export const useGoals = createTenantStore<GoalsState>((tenantId) => (set, get) => ({
  goals: initialGoals[tenantId],
  setResultProgress: (goalId, resultId, progress) =>
    set(({ goals }) => ({
      goals: goals.map((goal) => {
        if (goal.id !== goalId) return goal;
        const results = goal.results.map((item) =>
          item.id === resultId ? { ...item, progress } : item,
        );
        const completion = getGoalCompletion({ ...goal, results });
        return {
          ...goal,
          results,
          status: deriveStatus(completion, goal.status),
          stage: completion >= 100 ? 3 : goal.stage,
        };
      }),
    })),
  setStage: (goalId, stage) =>
    set(({ goals }) => ({
      goals: goals.map((goal) =>
        goal.id === goalId
          ? {
              ...goal,
              stage,
              status: stage >= 3 ? "completed" : goal.status,
            }
          : goal,
      ),
    })),
  addGoal: (goal) => set(({ goals }) => ({ goals: [goal, ...goals] })),
  removeGoal: (goalId) => {
    const target = get().goals.find((item) => item.id === goalId);
    if (!target) return undefined;
    set(({ goals }) => ({
      goals: goals.filter((item) => item.id !== goalId),
    }));
    return target;
  },
  restoreGoal: (goal) => set(({ goals }) => ({ goals: [goal, ...goals] })),
}));
