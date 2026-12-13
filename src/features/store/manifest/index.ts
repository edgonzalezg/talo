import { StorefrontIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const storeManifest: AppManifest = {
  id: "store",
  title: "Store",
  description: "What you sell, who buys it and what to send.",
  href: "/store",
  icon: StorefrontIcon,
};
