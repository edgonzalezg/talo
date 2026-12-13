import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const rolesManifest: AppManifest = {
  id: "roles",
  title: "Roles & permissions",
  description: "Access rules per workspace role across every module.",
  href: "/roles",
  icon: ShieldCheckIcon,
};
