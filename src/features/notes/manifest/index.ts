import { NotePencilIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const notesManifest: AppManifest = {
  id: "notes",
  title: "Notes",
  description: "What was said, planned and decided.",
  href: "/notes",
  icon: NotePencilIcon,
};
