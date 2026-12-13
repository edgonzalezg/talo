import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { RichEditor } from "./index";

const meta = {
  title: "Shared UI/RichEditor",
  component: RichEditor,
  args: {
    label: "Document body",
    value: "Release notes",
    onChange: () => {},
  },
} satisfies Meta<typeof RichEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WriteAndPreview: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return <RichEditor label={args.label} value={value} onChange={setValue} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole("textbox", { name: "Document body" });
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }));
    await expect(textarea).toHaveValue("**bold text**Release notes");
    await userEvent.click(canvas.getByRole("button", { name: "Preview" }));
    await expect(canvas.getByText("bold text")).toBeVisible();
  },
};
