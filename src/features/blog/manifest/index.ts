import { ArticleIcon } from "@phosphor-icons/react/dist/ssr";
import type { AppManifest } from "@/shared/lib/app-manifest";

export const blogManifest: AppManifest = {
  id: "blog",
  title: "Blog",
  description: "Published articles, drafts and the long-form editor.",
  href: "/blog",
  icon: ArticleIcon,
};
