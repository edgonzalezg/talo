import { KanbanIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const boardManifest: AppManifest = {
  id: "board",
  title: "Board",
  description: "Work in progress for the winter release.",
  href: "/board",
  icon: KanbanIcon,
};
