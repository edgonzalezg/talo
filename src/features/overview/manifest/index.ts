import { HouseIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const overviewManifest: AppManifest = {
  id: "overview",
  title: "Overview",
  description: "How the month is going and what needs you today.",
  href: "/",
  icon: HouseIcon,
};
