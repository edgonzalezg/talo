import type { Icon } from "@phosphor-icons/react";

/** What the shell needs to list, search and title an app. */
export interface AppManifest {
  id: string;
  title: string;
  /** One sentence shown under the page title. */
  description: string;
  href: string;
  icon: Icon;
}
