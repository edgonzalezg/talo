import { describe, expect, it } from "vitest";
import { estimateReadMinutes, useBlog } from "@/features/blog/model/store";

describe("blog store", () => {
  it("estimates reading time and saves new articles", () => {
    expect(estimateReadMinutes("word ".repeat(360))).toBe(2);
    const store = useBlog.forTenant("lumen");
    const before = store.getState().posts.length;
    store.getState().savePost({
      id: "post-test",
      slug: "test-post",
      title: "Studio release",
      excerpt: "Notes from our winter shoot.",
      category: "Studio",
      author: "soren",
      status: "draft",
      publishedAt: "2026-12-14",
      readMinutes: 1,
      body: "Short post body.",
    });
    expect(store.getState().posts).toHaveLength(before + 1);
  });
});
