import { Billing } from "@/features/billing";
import { billingManifest } from "@/features/billing/manifest";
import { Page } from "@/shell/page";

/** Billing route. */
export default function BillingPage() {
  return (
    <Page app={billingManifest}>
      <Billing />
    </Page>
  );
}
