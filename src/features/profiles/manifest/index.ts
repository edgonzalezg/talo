import { IdentificationCardIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const profilesManifest: AppManifest = {
  id: "profiles",
  title: "Public profiles",
  description: "Public-facing pages for people and the workspace company.",
  href: "/profiles",
  icon: IdentificationCardIcon,
};
