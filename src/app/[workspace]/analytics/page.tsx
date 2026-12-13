import { Analytics } from "@/features/analytics";
import { analyticsManifest } from "@/features/analytics/manifest";
import { Page } from "@/shell/page";

/** Analytics route. */
export default function AnalyticsPage() {
  return (
    <Page app={analyticsManifest}>
      <Analytics />
    </Page>
  );
}
