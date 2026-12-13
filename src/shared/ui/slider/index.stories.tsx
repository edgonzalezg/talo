import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Slider } from "./index";

const meta = {
  title: "Shared UI/Slider",
  component: Slider,
  args: {
    label: "Team seats",
    value: 10,
    min: 1,
    max: 50,
    step: 1,
    onValueChange: () => {},
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const KeyboardStep: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <div className="w-72">
        <Slider
          {...args}
          value={value}
          onValueChange={setValue}
          valueText={`${value} seats`}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slider = canvas.getByRole("slider", { name: "Team seats" });
    slider.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByText("11 seats")).toBeVisible();
  },
};
