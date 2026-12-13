import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../button";
import { ConfirmDialog } from "./index";

const onConfirm = fn();

const meta = {
  title: "Shared UI/ConfirmDialog",
  component: ConfirmDialog,
  args: {
    trigger: <Button variant="outline">Revoke key</Button>,
    title: "Revoke this API key?",
    description: "Requests using this key stop working immediately.",
    confirmLabel: "Revoke key",
    onConfirm,
  },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ConfirmAction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Revoke key" }));
    const dialog = await within(document.body).findByRole("alertdialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Revoke key" }),
    );
    await expect(onConfirm).toHaveBeenCalled();
  },
};
