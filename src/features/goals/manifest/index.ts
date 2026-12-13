import { TargetIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const goalsManifest: AppManifest = {
  id: "goals",
  title: "Goals",
  description: "Quarterly objectives and the measurable results behind them.",
  href: "/goals",
  icon: TargetIcon,
};
