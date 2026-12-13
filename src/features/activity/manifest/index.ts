import { ClockCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const activityManifest: AppManifest = {
  id: "activity",
  title: "Activity",
  description: "Who changed what, and when.",
  href: "/activity",
  icon: ClockCounterClockwiseIcon,
};
