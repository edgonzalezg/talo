import { StorefrontIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const storeManifest: AppManifest = {
  id: "store",
  title: "Store",
  description: "Catalog products, incoming orders and repeat buyers.",
  href: "/store",
  icon: StorefrontIcon,
};
