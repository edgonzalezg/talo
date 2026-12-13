import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialPosts } from "../data";
import type { BlogPost, PostStatus } from "./types";

interface BlogState {
  posts: readonly BlogPost[];
  /** Inserts or updates an article by id. */
  savePost: (post: BlogPost) => void;
  /** Updates publication state of an article. */
  setStatus: (id: string, status: PostStatus) => void;
  /** Removes an article and returns it for Undo. */
  removePost: (id: string) => BlogPost | undefined;
  /** Restores a removed article to the list. */
  restorePost: (post: BlogPost) => void;
}

/** Estimates reading time from word count. */
export function estimateReadMinutes(body: string) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

/** Workspace-scoped store for blog articles and drafts. */
export const useBlog = createTenantStore<BlogState>((tenantId) => (set, get) => ({
  posts: initialPosts[tenantId],
  savePost: (post) =>
    set(({ posts }) => {
      const exists = posts.some((item) => item.id === post.id);
      return {
        posts: exists
          ? posts.map((item) => (item.id === post.id ? post : item))
          : [post, ...posts],
      };
    }),
  setStatus: (id, status) =>
    set(({ posts }) => ({
      posts: posts.map((post) => (post.id === id ? { ...post, status } : post)),
    })),
  removePost: (id) => {
    const target = get().posts.find((post) => post.id === id);
    if (!target) return undefined;
    set(({ posts }) => ({ posts: posts.filter((post) => post.id !== id) }));
    return target;
  },
  restorePost: (post) => set(({ posts }) => ({ posts: [post, ...posts] })),
}));
