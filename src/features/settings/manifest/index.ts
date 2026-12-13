import { GearSixIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const settingsManifest: AppManifest = {
  id: "settings",
  title: "Settings",
  description: "Make the workspace look and behave the way you like.",
  href: "/settings",
  icon: GearSixIcon,
};
