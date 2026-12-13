import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { HoverCard } from "./index";

const meta = {
  title: "Shared UI/HoverCard",
  component: HoverCard,
  args: {
    trigger: (
      <button type="button" className="text-sm font-medium underline">
        Paloma Reyes
      </button>
    ),
    children: (
      <div className="space-y-1">
        <p className="font-medium text-ink">Paloma Reyes</p>
        <p className="text-xs text-ink-subtle">Product Designer</p>
      </div>
    ),
  },
} satisfies Meta<typeof HoverCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Paloma Reyes" });
    await userEvent.hover(trigger);
    await waitFor(() =>
      expect(within(document.body).getByText("Product Designer")).toBeVisible(),
    );
  },
};
