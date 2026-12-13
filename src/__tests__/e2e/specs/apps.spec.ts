import { expect, test } from "@playwright/test";
import { stubMapTiles } from "../support/routes";

test("overview switches area perspectives cleanly", async ({ page }) => {
  await page.goto("/northfold", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Operations" }).click();
  await expect(
    page.getByRole("rowheader", { name: "On-time deliveries" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Finance" }).click();
  await expect(
    page.getByRole("rowheader", { name: "Gross margin" }),
  ).toBeVisible();
});

test("blog opens an article and its rich text editor", async ({ page }) => {
  await page.goto("/northfold/blog", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Read", exact: true }).first().click();
  await expect(
    page.getByRole("button", { name: "Edit article" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edit article" }).click();
  await expect(
    page.getByRole("textbox", { name: "Article body" }),
  ).toBeVisible();
});

test("help center switches between questions and support tickets", async ({
  page,
}) => {
  await page.goto("/northfold/help", { waitUntil: "networkidle" });
  await expect(
    page.getByRole("button", { name: /switching between monthly and yearly/i }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Support tickets" }).click();
  await expect(page.getByText("SUP-412")).toBeVisible();
});

test("store switches across products, orders and customers", async ({ page }) => {
  await page.goto("/northfold/store", { waitUntil: "networkidle" });
  await expect(page.getByText("Hardware Security Key Pack")).toBeVisible();
  await page.getByRole("button", { name: "Orders" }).click();
  await expect(page.getByText("ORD-8841")).toBeVisible();
  await page.getByRole("button", { name: "Customers" }).click();
  await expect(page.getByText("Ingrid Solberg")).toBeVisible();
});

test("logistics renders routes and advances a delivery milestone", async ({
  page,
}) => {
  await stubMapTiles(page);
  await page.goto("/northfold/logistics", { waitUntil: "networkidle" });
  await expect(page.getByText("NF-DEL-904").first()).toBeVisible();
  await page.getByRole("button", { name: "Advance stage" }).click();
  await expect(page.getByText(/Advanced NF-DEL-904/)).toBeVisible();
});

test("restricted workspace route renders the 403 no-permission page", async ({
  page,
}) => {
  const response = await page.goto("/northfold/no-permission");
  expect(response?.status()).toBe(403);
  await expect(
    page.getByRole("heading", { name: "You cannot view this section" }),
  ).toBeVisible();
});
