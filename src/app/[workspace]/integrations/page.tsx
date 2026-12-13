import { Integrations } from "@/features/integrations";
import { integrationsManifest } from "@/features/integrations/manifest";
import { Page } from "@/shell/page";

/** Integrations route. */
export default function IntegrationsPage() {
  return (
    <Page app={integrationsManifest}>
      <Integrations />
    </Page>
  );
}
