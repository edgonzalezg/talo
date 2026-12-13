import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { PickList } from "./index";

const items = [
  { id: "a", name: "Northfold" },
  { id: "b", name: "Harbour & Pine" },
] as const;

const meta = {
  title: "Shared UI/PickList",
  component: PickList,
  args: {
    label: "Workspaces",
    items,
    selectedId: "a",
    onSelect: () => {},
    renderItem: (item) => <span>{item.id}</span>,
  },
} satisfies Meta<typeof PickList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SelectItem: Story = {
  render: () => {
    const [selected, setSelected] = useState("a");
    return (
      <div className="w-64 border border-line">
        <PickList
          label="Workspaces"
          items={items}
          selectedId={selected}
          onSelect={setSelected}
          renderItem={(item) => <span>{item.name}</span>}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const second = canvas.getByRole("button", { name: "Harbour & Pine" });
    await userEvent.click(second);
    await expect(second).toHaveAttribute("aria-current", "true");
  },
};
