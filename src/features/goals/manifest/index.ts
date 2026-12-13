import { TargetIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const goalsManifest: AppManifest = {
  id: "goals",
  title: "Goals",
  description: "What you want to reach this quarter and how far you are.",
  href: "/goals",
  icon: TargetIcon,
};
