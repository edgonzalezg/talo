import { TruckIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const logisticsManifest: AppManifest = {
  id: "logistics",
  title: "Logistics",
  description: "Where each delivery is and when it arrives.",
  href: "/logistics",
  icon: TruckIcon,
};
