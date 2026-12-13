import { PlugsConnectedIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const integrationsManifest: AppManifest = {
  id: "integrations",
  title: "Integrations",
  description: "External tools, sync cadence and signed webhook endpoints.",
  href: "/integrations",
  icon: PlugsConnectedIcon,
};
