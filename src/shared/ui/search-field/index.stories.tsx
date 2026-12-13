import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { SearchField } from "./index";

const meta = {
  title: "Shared UI/SearchField",
  component: SearchField,
  args: {
    label: "Search customers",
    value: "",
    onValueChange: () => {},
  },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TypeAndClear: Story = {
  render: (args) => {
    const [value, setValue] = useState("");
    return (
      <div className="w-64">
        <SearchField label={args.label} value={value} onValueChange={setValue} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole("searchbox", { name: "Search customers" });
    await userEvent.type(box, "Calder");
    await expect(box).toHaveValue("Calder");
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
    await expect(box).toHaveValue("");
  },
};
