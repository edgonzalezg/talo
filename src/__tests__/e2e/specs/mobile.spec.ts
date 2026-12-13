import { expect, test } from "@playwright/test";
import { routes, stubMapTiles } from "../support/routes";

for (const { path, title } of routes) {
  test(`${title} fits a phone without sideways scroll`, async ({ page }) => {
    await stubMapTiles(page);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("the menu drawer opens another page and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Billing" }).click();
  await expect(page).toHaveURL(/\/billing$/);
  await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
});

test("an invoice opens over the list and goes back", async ({ page }) => {
  await page.goto("/northfold/invoices");
  await page.getByRole("button", { name: /Harbour & Pine/ }).click();
  await expect(page.getByRole("article", { name: "Invoice NF-2046" })).toBeVisible();
  await page.getByRole("button", { name: "All invoices" }).click();
  await expect(page.getByRole("list", { name: "Invoices" })).toBeVisible();
});
