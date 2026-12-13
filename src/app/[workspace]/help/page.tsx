import { HelpCenter } from "@/features/help";
import { helpManifest } from "@/features/help/manifest";
import { Page } from "@/shell/page";

/** Help center route. */
export default function HelpPage() {
  return (
    <Page app={helpManifest}>
      <HelpCenter />
    </Page>
  );
}
