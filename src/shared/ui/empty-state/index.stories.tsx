import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { Button } from "../button";
import { EmptyState } from "./index";

const meta = {
  title: "Shared UI/EmptyState",
  component: EmptyState,
  args: {
    title: "No invoices yet",
    description: "Create your first invoice to start tracking payments.",
    action: <Button variant="primary">Create invoice</Button>,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("No invoices yet")).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Create invoice" }),
    ).toBeVisible();
  },
};
