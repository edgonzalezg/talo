import { LifebuoyIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const helpManifest: AppManifest = {
  id: "help",
  title: "Help center",
  description: "Answers to common questions, and a place to ask for help.",
  href: "/help",
  icon: LifebuoyIcon,
};
