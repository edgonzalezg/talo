import { expect, test } from "@playwright/test";

test("signs in with a password and a code, then opens a workspace", async ({ page }) => {
  await page.goto("/sign-in");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("Enter your password.")).toBeVisible();

  await page.getByLabel("Email").fill("someone@company.example");
  await page.getByRole("textbox", { name: "Password" }).fill("any sample text");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.getByRole("heading", { name: "Enter your code" })).toBeVisible();
  await page.getByRole("button", { name: "Go on" }).click();
  await expect(page.getByText("The code has six digits.")).toBeVisible();
  await page.getByRole("textbox", { name: "Code" }).click();
  await page.keyboard.type("482913");
  await expect(page.getByRole("textbox", { name: "Digit 6 of 6" })).toHaveValue("3");
  await page.getByRole("button", { name: "Go on" }).click();

  await page.getByRole("link", { name: /Harbour & Pine/ }).click();
  await expect(page).toHaveURL(/\/harbour-pine$/);
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
});

test("a new workspace gets an address and the chosen look", async ({ page }) => {
  await page.goto("/welcome");
  await page.getByRole("textbox", { name: "Name" }).fill("Café Norte");
  await expect(page.getByLabel("Address")).toHaveValue("cafe-norte");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("radio", { name: /Moss/ }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Open the workspace" }).click();
  await expect(page).toHaveURL(/\/northfold$/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "moss");
});

for (const name of ["Profile", "Security", "Notifications", "API keys"]) {
  test(`settings open on ${name} without errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    await page.goto("/northfold/settings");
    const link = page
      .getByRole("navigation", { name: "Settings" })
      .getByRole("link", { name });
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "page");
    await page.reload();
    await expect(link).toHaveAttribute("aria-current", "page");
    expect(problems).toEqual([]);
  });
}

test("a key is shown once and asks before it is revoked", async ({ page }) => {
  await page.goto("/northfold/settings/keys");
  await page.getByRole("button", { name: "New key" }).click();
  await page.getByRole("textbox", { name: "Name" }).fill("Shop");
  await page.getByRole("button", { name: "Create key" }).click();
  await expect(page.getByText(/^sample_/)).toBeVisible();
  await page.getByRole("button", { name: "I saved it" }).click();
  await expect(page.getByText(/^sample_/)).toBeHidden();

  await page.getByRole("button", { name: "Revoke Shop" }).click();
  const dialog = page.getByRole("alertdialog", { name: "Revoke Shop?" });
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByRole("button", { name: "Revoke Shop" })).toBeVisible();
  await page.getByRole("button", { name: "Revoke Shop" }).click();
  await dialog.getByRole("button", { name: "Revoke key" }).click();
  await expect(page.getByRole("button", { name: "Revoke Shop" })).toHaveCount(0);
});

test("the two new passwords must match", async ({ page }) => {
  await page.goto("/reset-password");
  await page.getByRole("textbox", { name: "New password" }).fill("a long password");
  await page.getByRole("textbox", { name: "Repeat it" }).fill("another password");
  await page.getByRole("button", { name: "Save password" }).click();
  await expect(page.getByText("The two passwords are different.")).toBeVisible();
});
