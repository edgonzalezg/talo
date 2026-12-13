import { ClockCountdownIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const timesheetManifest: AppManifest = {
  id: "timesheet",
  title: "Timesheet",
  description: "Weekly hours logged by project, ready for approval and billing.",
  href: "/timesheet",
  icon: ClockCountdownIcon,
};
