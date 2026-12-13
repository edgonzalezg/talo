export const goalStates = [
  { value: "on-track", label: "On track" },
  { value: "at-risk", label: "At risk" },
  { value: "completed", label: "Completed" },
] as const;

export type GoalStatus = (typeof goalStates)[number]["value"];

export interface KeyResult {
  id: string;
  label: string;
  progress: number;
  target: string;
}

/** Quarterly objective tracked across a workspace. */
export interface Goal {
  id: string;
  title: string;
  summary: string;
  owner: string;
  quarter: string;
  status: GoalStatus;
  /** Zero-based milestone index from 0 (Draft) to 3 (Reviewed). */
  stage: number;
  results: readonly KeyResult[];
}
