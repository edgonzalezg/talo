import { Store } from "@/features/store";
import { storeManifest } from "@/features/store/manifest";
import { Page } from "@/shell/page";

/** Store route. */
export default function StorePage() {
  return (
    <Page app={storeManifest}>
      <Store />
    </Page>
  );
}
