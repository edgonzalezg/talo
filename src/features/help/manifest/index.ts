import { LifebuoyIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const helpManifest: AppManifest = {
  id: "help",
  title: "Help center",
  description: "Verified answers for common questions and workspace support tickets.",
  href: "/help",
  icon: LifebuoyIcon,
};
