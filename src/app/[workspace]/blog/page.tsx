import { Blog } from "@/features/blog";
import { blogManifest } from "@/features/blog/manifest";
import { Page } from "@/shell/page";

/** Blog route. */
export default function BlogPage() {
  return (
    <Page app={blogManifest}>
      <Blog />
    </Page>
  );
}
