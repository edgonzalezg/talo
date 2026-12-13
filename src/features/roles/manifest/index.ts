import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const rolesManifest: AppManifest = {
  id: "roles",
  title: "Roles & permissions",
  description: "What each role can see and change.",
  href: "/roles",
  icon: ShieldCheckIcon,
};
