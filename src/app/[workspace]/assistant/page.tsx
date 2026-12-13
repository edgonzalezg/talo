import { Assistant } from "@/features/assistant";
import { assistantManifest } from "@/features/assistant/manifest";
import { Page } from "@/shell/page";

/** Assistant route. */
export default function AssistantPage() {
  return (
    <Page app={assistantManifest}>
      <Assistant />
    </Page>
  );
}
