import { TagIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const pricingManifest: AppManifest = {
  id: "pricing",
  title: "Pricing",
  description: "What each plan costs for a team of your size.",
  href: "/pricing",
  icon: TagIcon,
};
