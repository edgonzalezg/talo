import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "./index";

const meta = {
  title: "Shared UI/Toolbar",
  component: Toolbar,
  args: {
    label: "Editor tools",
    children: null,
  },
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ToggleActions: Story = {
  render: () => {
    const [bold, setBold] = useState(false);
    const [italic, setItalic] = useState(false);
    return (
      <Toolbar label="Editor tools">
        <ToolbarGroup>
          <ToolbarButton active={bold} onClick={() => setBold((v) => !v)}>
            Bold
          </ToolbarButton>
          <ToolbarButton active={italic} onClick={() => setItalic((v) => !v)}>
            Italic
          </ToolbarButton>
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarButton onClick={() => { setBold(false); setItalic(false); }}>
          Clear
        </ToolbarButton>
      </Toolbar>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const boldBtn = canvas.getByRole("button", { name: "Bold" });
    await expect(boldBtn).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(boldBtn);
    await expect(boldBtn).toHaveAttribute("aria-pressed", "true");
  },
};
