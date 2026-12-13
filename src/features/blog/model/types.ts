export type PostStatus = "published" | "draft" | "archived";

/** Article managed inside the workspace blog. */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  status: PostStatus;
  publishedAt: string;
  readMinutes: number;
  body: string;
}
