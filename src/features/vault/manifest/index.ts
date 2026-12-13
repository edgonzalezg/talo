import { FolderSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const vaultManifest: AppManifest = {
  id: "vault",
  title: "File vault",
  description: "Contracts, brand files and reports in one place.",
  href: "/vault",
  icon: FolderSimpleIcon,
};
