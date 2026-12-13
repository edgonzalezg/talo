import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { Button } from "../button";
import { Sheet, SheetBar, SheetSection } from "./index";

const meta = {
  title: "Shared UI/Sheet",
  component: Sheet,
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Composed: Story = {
  render: () => (
    <Sheet>
      <SheetBar title="Invoices" meta="12 total">
        <Button variant="primary">New invoice</Button>
      </SheetBar>
      <SheetSection title="Summary">
        <p className="text-sm text-ink-muted">
          Single surface divided by hairlines.
        </p>
      </SheetSection>
    </Sheet>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Invoices" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "New invoice" })).toBeVisible();
  },
};
