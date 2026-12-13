import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Banner } from "./index";

const meta = {
  title: "Shared UI/Banner",
  component: Banner,
  args: {
    tone: "warning",
    title: "Read-only access",
    description: "Ask an owner to enable changes for this workspace.",
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dismissible: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    return open ? (
      <Banner {...args} onDismiss={() => setOpen(false)} />
    ) : (
      <p className="text-sm text-ink-subtle">Notice dismissed</p>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Dismiss notice" }),
    );
    await expect(canvas.getByText("Notice dismissed")).toBeVisible();
  },
};
