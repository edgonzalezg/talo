import { NotePencilIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const notesManifest: AppManifest = {
  id: "notes",
  title: "Notes",
  description: "Shared meeting notes, specs and decisions with rich formatting.",
  href: "/notes",
  icon: NotePencilIcon,
};
