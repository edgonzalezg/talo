import { Academy } from "@/features/academy";
import { academyManifest } from "@/features/academy/manifest";
import { Page } from "@/shell/page";

/** Academy route. */
export default function AcademyPage() {
  return (
    <Page app={academyManifest}>
      <Academy />
    </Page>
  );
}
