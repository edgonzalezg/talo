import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { BrandLogo, BrandMark } from "./index";

const meta = {
  title: "Shell/Brand",
  component: BrandLogo,
} satisfies Meta<typeof BrandLogo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lockup: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Talo")).toBeVisible();
  },
};

export const MarkSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <BrandMark className="size-8" />
      <BrandMark />
      <BrandMark className="size-12" />
    </div>
  ),
};
