import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Tree, type TreeNode } from "./index";

const nodes: readonly TreeNode[] = [
  {
    id: "root",
    label: "Operations",
    meta: "2",
    children: [
      { id: "c1", label: "Shipping routes", meta: "4" },
      { id: "c2", label: "Customs docs", meta: "2" },
    ],
  },
];

const meta = {
  title: "Shared UI/Tree",
  component: Tree,
  args: {
    label: "Folders",
    nodes,
    defaultExpanded: ["root"],
  },
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SelectAndToggle: Story = {
  render: (args) => {
    const [selected, setSelected] = useState("c1");
    return (
      <div className="w-72 border border-line">
        <Tree {...args} selectedId={selected} onSelect={setSelected} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const target = canvas.getByRole("treeitem", { name: /Customs docs/i });
    await userEvent.click(target);
    await expect(target).toHaveAttribute("aria-selected", "true");
  },
};
