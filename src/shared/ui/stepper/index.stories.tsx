import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Stepper } from "./index";

const steps = [
  { id: "s1", label: "Dispatched", detail: "Left origin" },
  { id: "s2", label: "In transit", detail: "On linehaul" },
  { id: "s3", label: "Delivered", detail: "Signed" },
] as const;

const meta = {
  title: "Shared UI/Stepper",
  component: Stepper,
  args: {
    steps,
    current: 1,
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [current, setCurrent] = useState(args.current);
    return (
      <Stepper
        steps={args.steps}
        current={current}
        onStepClick={setCurrent}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const lastStepButton = canvas.getByRole("button", { name: /Delivered/i });
    await userEvent.click(lastStepButton);
    await expect(lastStepButton.closest("li")).toHaveAttribute(
      "aria-current",
      "step",
    );
  },
};
