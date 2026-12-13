import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Breadcrumbs } from "./index";

const onRootClick = fn();

const meta = {
  title: "Shared UI/Breadcrumbs",
  component: Breadcrumbs,
  args: {
    items: [
      { label: "Blog", onClick: onRootClick },
      { label: "Design" },
      { label: "Single-sheet interfaces" },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const current = canvas.getByText("Single-sheet interfaces");
    await expect(current).toHaveAttribute("aria-current", "page");
    await userEvent.click(canvas.getByRole("button", { name: "Blog" }));
    await expect(onRootClick).toHaveBeenCalled();
  },
};
