import type { Page } from "@playwright/test";

/** Every page of a workspace with its main heading. */
export const routes = [
  { path: "/northfold", title: "Overview" },
  { path: "/northfold/inbox", title: "Inbox" },
  { path: "/northfold/expenses", title: "Expenses" },
  { path: "/northfold/activity", title: "Activity" },
  { path: "/northfold/schedule", title: "Schedule" },
  { path: "/northfold/board", title: "Board" },
  { path: "/northfold/assistant", title: "Assistant" },
  { path: "/northfold/directory", title: "Directory" },
  { path: "/northfold/map", title: "Map" },
  { path: "/northfold/analytics", title: "Analytics" },
  { path: "/northfold/billing", title: "Billing" },
  { path: "/northfold/invoices", title: "Invoices" },
  { path: "/northfold/teams", title: "Teams" },
  { path: "/northfold/vault", title: "File vault" },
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
