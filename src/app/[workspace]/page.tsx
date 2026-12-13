import { Overview } from "@/features/overview";
import { overviewManifest } from "@/features/overview/manifest";
import { Page } from "@/shell/page";

/** Overview route. */
export default function OverviewPage() {
  return (
    <Page app={overviewManifest}>
      <Overview />
    </Page>
  );
}
