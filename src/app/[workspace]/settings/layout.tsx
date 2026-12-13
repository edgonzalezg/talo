import type { ReactNode } from "react";
import { SettingsFrame } from "@/features/settings";
import { settingsManifest } from "@/features/settings/manifest";
import { Page } from "@/shell/page";

/** Frame of every settings route. */
export default function SettingsLayout({ children }: { children: ReactNode }) {
  return (
    <Page app={settingsManifest}>
      <SettingsFrame>{children}</SettingsFrame>
    </Page>
  );
}
