import { Invoices } from "@/features/invoices";
import { invoicesManifest } from "@/features/invoices/manifest";
import { Page } from "@/shell/page";

/** Invoices route. */
export default function InvoicesPage() {
  return (
    <Page app={invoicesManifest}>
      <Invoices />
    </Page>
  );
}
