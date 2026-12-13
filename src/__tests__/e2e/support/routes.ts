import type { Page } from "@playwright/test";

/** Every page of a workspace with its main heading. */
export const routes = [
  { path: "/talo", title: "Overview" },
  { path: "/talo/inbox", title: "Inbox" },
  { path: "/talo/schedule", title: "Schedule" },
  { path: "/talo/board", title: "Board" },
  { path: "/talo/goals", title: "Goals" },
  { path: "/talo/notes", title: "Notes" },
  { path: "/talo/timesheet", title: "Timesheet" },
  { path: "/talo/assistant", title: "Assistant" },
  { path: "/talo/directory", title: "Directory" },
  { path: "/talo/map", title: "Map" },
  { path: "/talo/store", title: "Store" },
  { path: "/talo/logistics", title: "Logistics" },
  { path: "/talo/blog", title: "Blog" },
  { path: "/talo/profiles", title: "Public profiles" },
  { path: "/talo/analytics", title: "Analytics" },
  { path: "/talo/billing", title: "Billing" },
  { path: "/talo/pricing", title: "Pricing" },
  { path: "/talo/invoices", title: "Invoices" },
  { path: "/talo/expenses", title: "Expenses" },
  { path: "/talo/teams", title: "Teams" },
  { path: "/talo/roles", title: "Roles & permissions" },
  { path: "/talo/integrations", title: "Integrations" },
  { path: "/talo/vault", title: "File vault" },
  { path: "/talo/activity", title: "Activity" },
  { path: "/talo/help", title: "Help center" },
  { path: "/talo/academy", title: "Academy" },
  { path: "/talo/settings", title: "Settings" },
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
