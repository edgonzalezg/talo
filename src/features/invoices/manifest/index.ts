import { ReceiptIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const invoicesManifest: AppManifest = {
  id: "invoices",
  title: "Invoices",
  description: "What customers owe, what they paid and what is late.",
  href: "/invoices",
  icon: ReceiptIcon,
};
