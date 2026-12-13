import { Roles } from "@/features/roles";
import { rolesManifest } from "@/features/roles/manifest";
import { Page } from "@/shell/page";

/** Roles and permissions route. */
export default function RolesPage() {
  return (
    <Page app={rolesManifest}>
      <Roles />
    </Page>
  );
}
