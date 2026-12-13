import { Timesheet } from "@/features/timesheet";
import { timesheetManifest } from "@/features/timesheet/manifest";
import { Page } from "@/shell/page";

/** Timesheet route. */
export default function TimesheetPage() {
  return (
    <Page app={timesheetManifest}>
      <Timesheet />
    </Page>
  );
}
