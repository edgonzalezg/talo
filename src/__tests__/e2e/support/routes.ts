import type { Page } from "@playwright/test";

/** Every page of a workspace with its main heading. */
export const routes = [
  { path: "/northfold", title: "Overview" },
  { path: "/northfold/inbox", title: "Inbox" },
  { path: "/northfold/schedule", title: "Schedule" },
  { path: "/northfold/board", title: "Board" },
  { path: "/northfold/goals", title: "Goals" },
  { path: "/northfold/notes", title: "Notes" },
  { path: "/northfold/timesheet", title: "Timesheet" },
  { path: "/northfold/assistant", title: "Assistant" },
  { path: "/northfold/directory", title: "Directory" },
  { path: "/northfold/map", title: "Map" },
  { path: "/northfold/store", title: "Store" },
  { path: "/northfold/logistics", title: "Logistics" },
  { path: "/northfold/blog", title: "Blog" },
  { path: "/northfold/profiles", title: "Public profiles" },
  { path: "/northfold/analytics", title: "Analytics" },
  { path: "/northfold/billing", title: "Billing" },
  { path: "/northfold/pricing", title: "Pricing" },
  { path: "/northfold/invoices", title: "Invoices" },
  { path: "/northfold/expenses", title: "Expenses" },
  { path: "/northfold/teams", title: "Teams" },
  { path: "/northfold/roles", title: "Roles & permissions" },
  { path: "/northfold/integrations", title: "Integrations" },
  { path: "/northfold/vault", title: "File vault" },
  { path: "/northfold/activity", title: "Activity" },
  { path: "/northfold/help", title: "Help center" },
  { path: "/northfold/academy", title: "Academy" },
  { path: "/northfold/settings", title: "Settings" },
] as const;

/** Answers the map server with an empty world, so tests need no network. */
export async function stubMapTiles(page: Page) {
  await page.route("https://tiles.openfreemap.org/**", (route) =>
    route.request().url().endsWith("/planet")
      ? route.fulfill({
          json: {
            tilejson: "3.0.0",
            tiles: ["https://tiles.openfreemap.org/{z}/{x}/{y}.pbf"],
          },
        })
      : route.fulfill({ status: 204 }),
  );
}
