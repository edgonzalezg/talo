import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { Meter } from "./index";

const meta = {
  title: "Shared UI/Meter",
  component: Meter,
  args: {
    label: "Storage used",
    value: 92,
    max: 100,
    valueText: "92 of 100 GB",
  },
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NearLimit: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const meter = canvas.getByRole("meter", { name: "Storage used" });
    await expect(meter).toHaveAttribute("aria-valuenow", "92");
    await expect(canvas.getByText("92 of 100 GB")).toBeVisible();
  },
};
