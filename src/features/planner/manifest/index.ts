import { CalendarBlankIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const plannerManifest: AppManifest = {
  id: "planner",
  title: "Schedule",
  description: "Meetings, focus time and deadlines for the whole team.",
  href: "/schedule",
  icon: CalendarBlankIcon,
};
