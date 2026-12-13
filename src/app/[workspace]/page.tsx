import { Overview } from "@/features/overview";
import { overviewManifest } from "@/features/overview/manifest";
import { Page } from "@/shell/page";

// Next checks this index together with the workspace layout, which may wait.
export const instant = false;

/** Overview route. */
export default function OverviewPage() {
  return (
    <Page app={overviewManifest}>
      <Overview />
    </Page>
  );
}
