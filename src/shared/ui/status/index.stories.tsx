import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { Status } from "./index";

const meta = {
  title: "Shared UI/Status",
  component: Status,
  args: {
    tone: "success",
    children: "Paid",
  },
} satisfies Meta<typeof Status>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllTones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-5 text-sm">
      <Status tone="neutral">Draft</Status>
      <Status tone="accent">In review</Status>
      <Status tone="success">Paid</Status>
      <Status tone="warning">Pending</Status>
      <Status tone="danger">Overdue</Status>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Overdue")).toBeVisible();
  },
};
