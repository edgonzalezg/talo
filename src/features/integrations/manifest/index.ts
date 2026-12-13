import { PlugsConnectedIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const integrationsManifest: AppManifest = {
  id: "integrations",
  title: "Integrations",
  description: "The other tools your workspace talks to.",
  href: "/integrations",
  icon: PlugsConnectedIcon,
};
