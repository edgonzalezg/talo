import { expect, type Locator, type Page, test } from "@playwright/test";

/** Drags with real mouse steps, as the drag libraries need to see movement. */
async function drag(page: Page, from: Locator, to: Locator) {
  const start = await from.boundingBox();
  const end = await to.boundingBox();
  if (!start || !end) throw new Error("Nothing to drag");
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await page.mouse.down();
  await page.mouse.move(end.x + end.width / 2, end.y + end.height / 2, {
    steps: 20,
  });
  await page.mouse.up();
}

/** Types a date or time from its first segment; focus moves on by itself. */
async function typeInto(page: Page, field: Locator, keys: string) {
  await field.getByRole("spinbutton").first().click();
  await page.keyboard.type(keys);
}

test.describe("board", () => {
  test.beforeEach(({ page }) =>
    page.goto("/talo/board", { waitUntil: "networkidle" }),
  );

  test("moves a card to another stage with the mouse", async ({ page }) => {
    const review = page.getByRole("region", { name: "In review" });
    const card = page.getByRole("button", { name: /^Cut the cold start/ });
    await drag(page, card, review.getByRole("button", { name: /^New empty/ }));
    await expect(review.getByRole("button", { name: /^Cut the cold/ })).toBeVisible();
  });

  test("puts the card back when a keyboard move is cancelled", async ({ page }) => {
    const doing = page.getByRole("region", { name: "In progress" });
    const card = doing.getByRole("button", { name: /^Bulk actions/ });
    await card.focus();
    await page.keyboard.press("Space");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    await expect(card).toBeVisible();
  });

  test("adds a card and explains a missing title", async ({ page }) => {
    await page.getByRole("button", { name: "Add card" }).click();
    const drawer = page.getByRole("dialog", { name: "New card" });
    await drawer.getByRole("button", { name: "Add card" }).click();
    await expect(drawer.getByText("Write a title with at least 3 letters.")).toBeVisible();
    await drawer.getByLabel("Title").fill("Check the release notes");
    await drawer.getByRole("button", { name: "Add card" }).click();
    await expect(
      page
        .getByRole("region", { name: "To do" })
        .getByRole("button", { name: "Check the release notes" }),
    ).toBeVisible();
  });
});

test.describe("schedule", () => {
  test.beforeEach(({ page }) => page.goto("/talo/schedule"));

  test("creates an event and shows it in the month", async ({ page }) => {
    await page.getByRole("button", { name: "Add event" }).click();
    const dialog = page.getByRole("dialog", { name: "New event" });
    await dialog.getByLabel("Name").fill("Team lunch");
    await typeInto(page, dialog.getByRole("group", { name: "Date" }), "12222026");
    await typeInto(page, dialog.getByRole("group", { name: "From" }), "1230PM");
    await typeInto(page, dialog.getByRole("group", { name: "To" }), "1200PM");
    await dialog.getByRole("button", { name: "Open calendar" }).click();
    await page.getByRole("button", { name: /December 23, 2026/ }).click();
    await dialog.getByRole("button", { name: "Add event" }).click();
    await expect(dialog.getByText("End after the start time.")).toBeVisible();
    await typeInto(page, dialog.getByRole("group", { name: "To" }), "130PM");
    await dialog.getByRole("button", { name: "Add event" }).click();
    await expect(page.getByText("19 events")).toBeVisible();
    await expect(page.getByText("Team lunch", { exact: true })).toBeVisible();
  });

  test("switches views and moves between weeks", async ({ page }) => {
    await page.getByRole("button", { name: "Week", exact: true }).click();
    await expect(page.getByText("Dec 14 – 20")).toBeVisible();
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect(page.getByText("Dec 21 – 27")).toBeVisible();
    await page.getByRole("button", { name: "Go to today" }).click();
    await expect(page.getByText("Dec 14 – 20")).toBeVisible();
  });
});

test("the inbox reads, answers and archives a conversation", async ({ page }) => {
  await page.goto("/talo/inbox");
  await expect(page.getByText("2 unread")).toBeVisible();
  await page.getByRole("button", { name: /Joost de Wit/ }).click();
  await expect(page.getByText("1 unread")).toBeVisible();
  const thread = page.getByRole("article", { name: "Invoice TL-2041" });
  await thread.getByRole("textbox").fill("Thank you, here it is again.");
  await page.keyboard.press("Control+Enter");
  await expect(
    thread.getByRole("listitem").filter({ hasText: "here it is again" }),
  ).toBeVisible();
  await thread.getByRole("button", { name: "Archive" }).click();
  await expect(page.getByRole("button", { name: /Joost de Wit/ })).toHaveCount(0);
});

test("the assistant answers with data from the workspace", async ({ page }) => {
  await page.goto("/talo/assistant");
  await page.getByRole("button", { name: "Which invoices are late?" }).click();
  const log = page.getByRole("log");
  await expect(log.getByRole("cell", { name: "TL-2041" })).toBeVisible();
  await expect(log.getByText("Sample answer, no model is connected.")).toBeVisible();
  const threads = page.getByRole("complementary", { name: "Threads" });
  await threads.getByRole("button", { name: "New thread" }).first().click();
  await expect(page.getByText("What do you want to know?")).toBeVisible();
  await threads
    .getByRole("button", { name: "Which invoices are late?" })
    .click();
  await expect(log.getByRole("cell", { name: "TL-2041" })).toBeVisible();
});
