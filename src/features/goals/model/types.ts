export type GoalStatus = "on-track" | "at-risk" | "completed";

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
