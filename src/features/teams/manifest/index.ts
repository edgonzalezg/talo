import { UsersIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const teamsManifest: AppManifest = {
  id: "teams",
  title: "Teams",
  description: "Who is in the workspace and what they can do.",
  href: "/teams",
  icon: UsersIcon,
};
