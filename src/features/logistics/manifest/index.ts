import { TruckIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const logisticsManifest: AppManifest = {
  id: "logistics",
  title: "Logistics",
  description: "Active deliveries mapped along origin-to-destination routes.",
  href: "/logistics",
  icon: TruckIcon,
};
