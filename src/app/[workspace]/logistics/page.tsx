import { Logistics } from "@/features/logistics";
import { logisticsManifest } from "@/features/logistics/manifest";
import { Page } from "@/shell/page";

/** Logistics route. */
export default function LogisticsPage() {
  return (
    <Page app={logisticsManifest}>
      <Logistics />
    </Page>
  );
}
