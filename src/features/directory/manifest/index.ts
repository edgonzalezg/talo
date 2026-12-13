import { AddressBookIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const directoryManifest: AppManifest = {
  id: "directory",
  title: "Directory",
  description: "Every company you work with and the people in it.",
  href: "/directory",
  icon: AddressBookIcon,
};
