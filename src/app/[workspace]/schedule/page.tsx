import { Planner } from "@/features/planner";
import { plannerManifest } from "@/features/planner/manifest";
import { Page } from "@/shell/page";

/** Schedule route. */
export default function SchedulePage() {
  return (
    <Page app={plannerManifest}>
      <Planner />
    </Page>
  );
}
