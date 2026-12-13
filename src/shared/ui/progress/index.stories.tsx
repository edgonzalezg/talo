import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { Progress } from "./index";

const meta = {
  title: "Shared UI/Progress",
  component: Progress,
  args: {
    label: "Quarterly goal completion",
    value: 74,
    tone: "accent",
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole("progressbar", {
      name: "Quarterly goal completion",
    });
    await expect(bar).toHaveAttribute("aria-valuenow", "74");
    await expect(canvas.getByText("74%")).toBeVisible();
  },
};
