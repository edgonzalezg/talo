import { Teams } from "@/features/teams";
import { teamsManifest } from "@/features/teams/manifest";
import { Page } from "@/shell/page";

/** Teams route. */
export default function TeamsPage() {
  return (
    <Page app={teamsManifest}>
      <Teams />
    </Page>
  );
}
