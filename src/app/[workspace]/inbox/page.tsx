import { Inbox } from "@/features/inbox";
import { inboxManifest } from "@/features/inbox/manifest";
import { Page } from "@/shell/page";

/** Inbox route. */
export default function InboxPage() {
  return (
    <Page app={inboxManifest}>
      <Inbox />
    </Page>
  );
}
