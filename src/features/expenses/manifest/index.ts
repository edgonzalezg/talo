import { WalletIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const expensesManifest: AppManifest = {
  id: "expenses",
  title: "Expenses",
  description: "What people paid for work and who approves it.",
  href: "/expenses",
  icon: WalletIcon,
};
