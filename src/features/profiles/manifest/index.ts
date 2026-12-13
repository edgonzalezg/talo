import { IdentificationCardIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const profilesManifest: AppManifest = {
  id: "profiles",
  title: "Public profiles",
  description: "What others see about your company and its people.",
  href: "/profiles",
  icon: IdentificationCardIcon,
};
