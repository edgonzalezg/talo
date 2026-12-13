import { ArticleIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const blogManifest: AppManifest = {
  id: "blog",
  title: "Blog",
  description: "What you publish and what is still a draft.",
  href: "/blog",
  icon: ArticleIcon,
};
