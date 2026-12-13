import { Goals } from "@/features/goals";
import { goalsManifest } from "@/features/goals/manifest";
import { Page } from "@/shell/page";

/** Goals route. */
export default function GoalsPage() {
  return (
    <Page app={goalsManifest}>
      <Goals />
    </Page>
  );
}
