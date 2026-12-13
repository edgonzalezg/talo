import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Segmented } from "./index";

const options = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
] as const;

const meta = {
  title: "Shared UI/Segmented",
  component: Segmented,
  args: {
    label: "Billing cycle",
    value: "monthly",
    onValueChange: () => {},
    options,
  },
} satisfies Meta<typeof Segmented>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SwitchChoice: Story = {
  render: () => {
    const [value, setValue] = useState<"monthly" | "yearly">("monthly");
    return (
      <Segmented
        label="Billing cycle"
        value={value}
        onValueChange={setValue}
        options={options}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const yearly = canvas.getByRole("button", { name: "Yearly" });
    await userEvent.click(yearly);
    await expect(yearly).toHaveAttribute("aria-pressed", "true");
  },
};
