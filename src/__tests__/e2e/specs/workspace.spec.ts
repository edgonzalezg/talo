import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test.describe("teams", () => {
  test.beforeEach(({ page }) => page.goto("/northfold/teams"));

  test("invites a person once", async ({ page }) => {
    const dialog = page.getByRole("dialog", { name: "Invite someone" });
    await page.getByRole("button", { name: "Invite" }).click();
    await dialog.getByLabel("Email").fill("owen@northfold.example");
    await dialog.getByRole("button", { name: "Invite" }).click();
    await expect(dialog.getByText("already in the workspace")).toBeVisible();
    await dialog.getByLabel("Email").fill("lena@northfold.example");
    await dialog.getByRole("button", { name: "Invite" }).click();
    await expect(page.getByText("9 of 12 seats")).toBeVisible();
    await expect(page.getByText("Invitation pending")).toBeVisible();
  });

  test("keeps the last owner", async ({ page }) => {
    await page.getByRole("button", { name: "Actions for Maren Holt" }).click();
    await expect(
      page.getByRole("menuitem", { name: "Remove from workspace" }),
    ).toHaveAttribute("aria-disabled", "true");
  });

  test("filters by name", async ({ page }) => {
    await page.getByRole("searchbox", { name: "Search people" }).fill("aiko");
    await expect(page.getByRole("row")).toHaveCount(2);
  });
});

test("the vault stores an added file and gives it back", async ({ page }) => {
  await page.goto("/northfold/vault");
  await page.getByRole("button", { name: /^Contracts/ }).click();
  await page.locator('input[type="file"]').setInputFiles({
    name: "terms.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Net 30"),
  });
  await page.getByRole("button", { name: "terms.txt" }).click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download" }).click();
  const file = await download;
  expect(await readFile(await file.path(), "utf8")).toBe("Net 30");
});

test("appearance choices apply at once and survive a reload", async ({ page }) => {
  await page.goto("/northfold/settings");
  const root = page.locator("html");
  await page.getByRole("radio", { name: /Moss/ }).click();
  await page
    .getByRole("group", { name: "Corners" })
    .getByRole("button", { name: "Round" })
    .click();
  await expect(root).toHaveAttribute("data-theme", "moss");
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "moss");
  await expect(root).toHaveAttribute("data-corners", "round");
  await page.getByRole("button", { name: "Undo changes" }).click();
  await expect(root).not.toHaveAttribute("data-corners");
});
