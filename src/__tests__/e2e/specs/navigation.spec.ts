import { expect, test } from "@playwright/test";
import { routes, stubMapTiles } from "../support/routes";

for (const { path, title } of routes) {
  test(`${title} loads without errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(message.text());
    });

    await stubMapTiles(page);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(
      page.getByRole("link", { name: title, exact: true }),
    ).toHaveAttribute("aria-current", "page");
    expect(problems).toEqual([]);
  });
}

test("the command menu opens pages from the keyboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search" }).waitFor();
  await page.keyboard.press("Control+k");
  await page.getByPlaceholder("Go to a page or run an action").fill("invoi");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/invoices$/);
});

test("a workspace outside the account does not open", async ({ page }) => {
  await page.goto("/someone-else/invoices");
  await expect(
    page.getByRole("heading", { name: "There is nothing here" }),
  ).toBeVisible();
});

test("changes in one workspace stay out of the others", async ({ page }) => {
  await page.goto("/northfold/board");
  const card = page.getByRole("button", { name: /^Bulk actions/ });
  await card.click({ button: "right" });
  await page.getByRole("menuitem", { name: "Delete" }).click();
  await expect(card).toBeHidden();

  await page.getByRole("button", { name: /Northfold/ }).first().click();
  await page.getByRole("menuitem", { name: /Harbour & Pine/ }).click();
  await expect(page).toHaveURL(/\/harbour-pine/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "harbor");
  await expect(page.getByRole("button", { name: /^Bulk actions/ })).toHaveCount(0);
});

test("the bell clears its unread notices", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Notifications, 2 unread" }).click();
  await page.getByRole("button", { name: "Mark all read" }).click();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Notifications", exact: true }),
  ).toBeVisible();
});

test("the sidebar stays collapsed after a reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Collapse sidebar" }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Expand sidebar" }),
  ).toBeVisible();
});
