import { Directory } from "@/features/directory";
import { directoryManifest } from "@/features/directory/manifest";
import { Page } from "@/shell/page";

/** Directory route. */
export default function DirectoryPage() {
  return (
    <Page app={directoryManifest}>
      <Directory />
    </Page>
  );
}
