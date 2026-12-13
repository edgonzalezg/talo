import { academyManifest } from "@/features/academy/manifest";
import { activityManifest } from "@/features/activity/manifest";
import { analyticsManifest } from "@/features/analytics/manifest";
import { assistantManifest } from "@/features/assistant/manifest";
import { billingManifest } from "@/features/billing/manifest";
import { blogManifest } from "@/features/blog/manifest";
import { boardManifest } from "@/features/board/manifest";
import { directoryManifest } from "@/features/directory/manifest";
import { expensesManifest } from "@/features/expenses/manifest";
import { goalsManifest } from "@/features/goals/manifest";
import { helpManifest } from "@/features/help/manifest";
import { inboxManifest } from "@/features/inbox/manifest";
import { integrationsManifest } from "@/features/integrations/manifest";
import { invoicesManifest } from "@/features/invoices/manifest";
import { logisticsManifest } from "@/features/logistics/manifest";
import { mapManifest } from "@/features/map/manifest";
import { notesManifest } from "@/features/notes/manifest";
import { overviewManifest } from "@/features/overview/manifest";
import { plannerManifest } from "@/features/planner/manifest";
import { pricingManifest } from "@/features/pricing/manifest";
import { profilesManifest } from "@/features/profiles/manifest";
import { rolesManifest } from "@/features/roles/manifest";
import { settingsManifest } from "@/features/settings/manifest";
import { storeManifest } from "@/features/store/manifest";
import { teamsManifest } from "@/features/teams/manifest";
import { timesheetManifest } from "@/features/timesheet/manifest";
import { vaultManifest } from "@/features/vault/manifest";
import type { AppManifest } from "@/shared/lib/app-manifest";

export interface NavigationSection {
  title: string;
  apps: readonly AppManifest[];
}

/** Single source for the sidebar, the mobile menu and the command menu. */
export const navigation: readonly NavigationSection[] = [
  {
    title: "Work",
    apps: [
      overviewManifest,
      inboxManifest,
      plannerManifest,
      boardManifest,
      goalsManifest,
      notesManifest,
      timesheetManifest,
      assistantManifest,
    ],
  },
  {
    title: "Customers",
    apps: [
      directoryManifest,
      mapManifest,
      storeManifest,
      logisticsManifest,
      blogManifest,
      profilesManifest,
    ],
  },
  {
    title: "Money",
    apps: [
      analyticsManifest,
      billingManifest,
      pricingManifest,
      invoicesManifest,
      expensesManifest,
    ],
  },
  {
    title: "Workspace",
    apps: [
      teamsManifest,
      rolesManifest,
      integrationsManifest,
      vaultManifest,
      activityManifest,
      helpManifest,
      academyManifest,
    ],
  },
];

/** Apps held at the bottom of the sidebar, apart from daily work. */
export const pinnedApps: readonly AppManifest[] = [settingsManifest];

/** Every app in the order the sidebar shows them. */
export const allApps: readonly AppManifest[] = [
  ...navigation.flatMap((section) => section.apps),
  ...pinnedApps,
];

/** Tells whether a link points to the current page or one of its children. */
export function isCurrent(href: string, pathname: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}
