import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test.describe("invoices", () => {
  test.beforeEach(({ page }) => page.goto("/northfold/invoices"));

  test("marks a late invoice as paid and undoes it", async ({ page }) => {
    await expect(page.getByText("$17,380.00 open")).toBeVisible();
    await page.getByRole("button", { name: "Mark as paid" }).click();
    await expect(page.getByText("$8,740.00 open")).toBeVisible();
    await page.getByRole("button", { name: "Undo" }).click();
    await expect(page.getByText("$17,380.00 open")).toBeVisible();
  });

  test("writes a new invoice with two lines", async ({ page }) => {
    await page.getByRole("button", { name: "New invoice" }).click();
    const dialog = page.getByRole("dialog", { name: "New invoice" });
    await dialog.getByRole("textbox", { name: "Customer", exact: true }).fill("Alder Works");
    await dialog.getByLabel("Email").fill("pay@alder.example");
    await dialog.getByLabel("Description").fill("Setup");
    await dialog.getByLabel("Rate in dollars").fill("250");
    await dialog.getByRole("button", { name: "Add line" }).click();
    await dialog.getByLabel("Description").nth(1).fill("Training");
    await dialog.getByLabel("Quantity").nth(1).fill("2");
    await dialog.getByLabel("Rate in dollars").nth(1).fill("99.5");
    await expect(dialog.getByText("$449.00")).toBeVisible();
    await dialog.getByRole("button", { name: "Save draft" }).click();
    await expect(
      page.getByRole("article", { name: "Invoice NF-2048" }),
    ).toContainText("Alder Works");
  });

  test("downloads a real PDF", async ({ page }) => {
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download PDF" }).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe("NF-2041.pdf");
    const content = await readFile(await file.path());
    expect(content.subarray(0, 5).toString()).toBe("%PDF-");
  });
});

test("billing confirms the price before it switches plan", async ({ page }) => {
  await page.goto("/northfold/billing");
  await page.getByRole("button", { name: /^Yearly/ }).click();
  await page.getByRole("button", { name: "Switch to Company" }).click();
  const dialog = page.getByRole("dialog", { name: "Switch to Company?" });
  await expect(dialog).toContainText("$2,800.00 each year");
  await dialog.getByRole("button", { name: "Switch plan" }).click();
  await expect(page.getByText("Company plan", { exact: true })).toBeVisible();
});

test("an expense is sent, approved and undone", async ({ page }) => {
  await page.goto("/northfold/expenses");
  await expect(page.getByText("$492.70 waiting")).toBeVisible();
  await page.getByRole("button", { name: "New expense" }).click();
  const dialog = page.getByRole("dialog", { name: "New expense" });
  await dialog.getByRole("button", { name: "Send for approval" }).click();
  await expect(dialog.getByText("Enter an amount above zero.")).toBeVisible();
  await dialog.getByLabel("What for").fill("Stamps");
  await dialog.getByRole("textbox", { name: "Amount" }).fill("10");
  await dialog.getByRole("button", { name: "Send for approval" }).click();
  await expect(page.getByText("$502.70 waiting")).toBeVisible();
  await page.getByRole("button", { name: "Approve Stamps" }).click();
  await expect(page.getByText("$492.70 waiting")).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByText("$502.70 waiting")).toBeVisible();
});

test("analytics shows the same period as a table", async ({ page }) => {
  await page.goto("/northfold/analytics");
  await page.getByRole("button", { name: "30 days" }).click();
  await page.getByRole("button", { name: "Show as table" }).click();
  const table = page.getByRole("table", { name: "Revenue by date" });
  await expect(table.getByRole("row")).toHaveCount(31);
});
