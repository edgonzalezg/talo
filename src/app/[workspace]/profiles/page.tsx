import { Profiles } from "@/features/profiles";
import { profilesManifest } from "@/features/profiles/manifest";
import { Page } from "@/shell/page";

/** Public profiles route. */
export default function ProfilesPage() {
  return (
    <Page app={profilesManifest}>
      <Profiles />
    </Page>
  );
}
