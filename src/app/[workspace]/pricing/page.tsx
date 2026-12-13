import { Pricing } from "@/features/pricing";
import { pricingManifest } from "@/features/pricing/manifest";
import { Page } from "@/shell/page";

/** Pricing route. */
export default function PricingPage() {
  return (
    <Page app={pricingManifest}>
      <Pricing />
    </Page>
  );
}
