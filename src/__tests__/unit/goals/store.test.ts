import { describe, expect, it } from "vitest";
import { getGoalCompletion, useGoals } from "@/features/goals/model/store";

describe("goals store", () => {
  it("recalculates completion and status when key results update", () => {
    const store = useGoals.forTenant("lumen");
    const [goal] = store.getState().goals;
    for (const result of goal.results) {
      store.getState().setResultProgress(goal.id, result.id, 100);
    }
    const updated = store.getState().goals.find((item) => item.id === goal.id)!;
    expect(getGoalCompletion(updated)).toBe(100);
    expect(updated.status).toBe("completed");
  });

  it("removes and restores goals cleanly per workspace", () => {
    const store = useGoals.forTenant("harbour-pine");
    const count = store.getState().goals.length;
    const removed = store.getState().removeGoal(store.getState().goals[0].id);
    expect(removed).toBeDefined();
    expect(store.getState().goals).toHaveLength(count - 1);
    store.getState().restoreGoal(removed!);
    expect(store.getState().goals).toHaveLength(count);
  });
});
