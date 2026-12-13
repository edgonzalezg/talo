import { ClockCountdownIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const timesheetManifest: AppManifest = {
  id: "timesheet",
  title: "Timesheet",
  description: "Where the hours of the week went and who approves them.",
  href: "/timesheet",
  icon: ClockCountdownIcon,
};
