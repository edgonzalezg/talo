import { Status, type StatusTone } from "@/shared/ui/status";
import { type StageId, stages } from "./types";

const tones: Record<StageId, StatusTone> = {
  customer: "success",
  trial: "accent",
  partner: "warning",
  former: "neutral",
};

/** Where a company stands with the workspace. */
export function StageStatus({ stage }: { stage: StageId }) {
  return (
    <Status tone={tones[stage]}>
      {stages.find(({ value }) => value === stage)?.label}
    </Status>
  );
}
