import { CreditCardIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const billingManifest: AppManifest = {
  id: "billing",
  title: "Billing",
  description: "Your plan, what you have used and how you pay.",
  href: "/billing",
  icon: CreditCardIcon,
};
