import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Accordion } from "./index";

const meta = {
  title: "Shared UI/Accordion",
  component: Accordion,
  args: {
    defaultValue: ["billing"],
    items: [
      {
        value: "billing",
        title: "How does yearly billing work?",
        meta: "Billing",
        content: "Yearly plans include two free months applied on renewal.",
      },
      {
        value: "roles",
        title: "Who can edit workspace roles?",
        meta: "Access",
        content: "Only workspace owners and admins can modify permissions.",
      },
    ],
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText(/two free months applied on renewal/i),
    ).toBeVisible();
    const secondTrigger = canvas.getByRole("button", {
      name: /Who can edit workspace roles/i,
    });
    await userEvent.click(secondTrigger);
    await waitFor(() =>
      expect(
        canvas.getByText(/Only workspace owners and admins/i),
      ).toBeVisible(),
    );
  },
};
