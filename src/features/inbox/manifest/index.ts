import { TrayIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const inboxManifest: AppManifest = {
  id: "inbox",
  title: "Inbox",
  description: "What customers write to you, answered in one place.",
  href: "/inbox",
  icon: TrayIcon,
};
