export const postStates = [
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
  { value: "archived", label: "Archived" },
] as const;

export type PostStatus = (typeof postStates)[number]["value"];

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
