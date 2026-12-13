import { ChatCircleIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const assistantManifest: AppManifest = {
  id: "assistant",
  title: "Assistant",
  description: "Ask about your workspace in plain language.",
  href: "/assistant",
  icon: ChatCircleIcon,
};
