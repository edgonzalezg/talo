import { expect, type Page, test } from "@playwright/test";
import { routes, stubMapTiles } from "../support/routes";

interface Look {
  theme?: string;
  scheme?: "light" | "dark";
  sidebar?: "expanded" | "collapsed";
  overrides?: Record<string, string>;
}

/** Opens a page with stored preferences and waits until it is settled. */
async function openWith(page: Page, path: string, look: Look) {
  const { theme = "synergy", overrides = {} } = look;
  const { scheme = "light", sidebar = "expanded" } = look;
  const state = { scheme, sidebar, looks: { talo: { theme, overrides } } };
  await stubMapTiles(page);
  await page.addInitScript((value) => {
    localStorage.setItem("talo.preferences", value);
  }, JSON.stringify({ state, version: 1 }));
  await page.goto(path, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
}

for (const { path, title } of routes) {
  for (const scheme of ["light", "dark"] as const) {
    test(`${title}, ${scheme}`, async ({ page }) => {
      await openWith(page, path, { scheme });
      await expect(page).toHaveScreenshot({
        fullPage: true,
        mask: [page.locator("main canvas")],
      });
    });
  }
}

for (const theme of ["obsidian", "slate", "carbon", "meridian", "moss", "harbor", "ink"]) {
  for (const scheme of ["light", "dark"] as const) {
    test(`theme ${theme}, ${scheme}`, async ({ page }) => {
      await openWith(page, "/talo/invoices", { theme, scheme });
      await expect(page).toHaveScreenshot();
    });
  }
}

test("overrides on top of a theme", async ({ page }) => {
  await openWith(page, "/talo/board", {
    overrides: {
      accent: "orange",
      heading: "serif",
      corners: "round",
      borders: "heavy",
      shadows: "lifted",
      density: "roomy",
    },
  });
  await expect(page).toHaveScreenshot();
});

test("collapsed sidebar", async ({ page }) => {
  await openWith(page, "/talo", { sidebar: "collapsed" });
  await expect(page).toHaveScreenshot();
});
