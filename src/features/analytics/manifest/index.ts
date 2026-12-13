import { ChartLineIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const analyticsManifest: AppManifest = {
  id: "analytics",
  title: "Analytics",
  description: "Revenue, acquisition and retention over time.",
  href: "/analytics",
  icon: ChartLineIcon,
};
