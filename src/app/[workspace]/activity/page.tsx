import { ActivityLog } from "@/features/activity";
import { activityManifest } from "@/features/activity/manifest";
import { Page } from "@/shell/page";

/** Activity route. */
export default function ActivityPage() {
  return (
    <Page app={activityManifest}>
      <ActivityLog />
    </Page>
  );
}
