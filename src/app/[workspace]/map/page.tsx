import { CustomerMap } from "@/features/map";
import { mapManifest } from "@/features/map/manifest";
import { Page } from "@/shell/page";

/** Map route. */
export default function MapPage() {
  return (
    <Page app={mapManifest}>
      <CustomerMap />
    </Page>
  );
}
