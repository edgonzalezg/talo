"use client";

import { PencilSimpleIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { Streamdown } from "streamdown";
import { getPerson } from "@/shared/lib/people";
import { Avatar } from "@/shared/ui/avatar";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { HoverCard } from "@/shared/ui/hover-card";
import { Pagination } from "@/shared/ui/pagination";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Status, type StatusTone } from "@/shared/ui/status";
import { PostEditor } from "./components/post-editor";
import { useBlog } from "./model/store";
import type { BlogPost, PostStatus } from "./model/types";

type StatusFilter = "all" | PostStatus;
type ViewMode =
  | { kind: "list" }
  | { kind: "article"; id: string }
  | { kind: "editor"; post: BlogPost | null };

const PAGE_SIZE = 4;

const filters: readonly { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
  { value: "archived", label: "Archived" },
];

const toneByStatus: Record<PostStatus, StatusTone> = {
  published: "success",
  draft: "accent",
  archived: "neutral",
};

/** Blog management with paginated list, article reader and rich text editor. */
export function Blog() {
  const { posts, savePost, setStatus, removePost, restorePost } = useBlog();
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<ViewMode>({ kind: "list" });

  const filtered = posts.filter((post) => {
    if (filter !== "all" && post.status !== filter) return false;
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (
      post.title.toLowerCase().includes(term) ||
      post.excerpt.toLowerCase().includes(term) ||
      post.category.toLowerCase().includes(term)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const handleDelete = (id: string) => {
    const deleted = removePost(id);
    if (!deleted) return;
    setView({ kind: "list" });
    toast(`Deleted "${deleted.title}"`, {
      action: { label: "Undo", onClick: () => restorePost(deleted) },
    });
  };

  if (view.kind === "editor") {
    return (
      <Sheet>
        <SheetBar
          title={view.post ? "Edit article" : "New article"}
          meta="Rich text editor"
        />
        <PostEditor
          post={view.post}
          onCancel={() =>
            setView(
              view.post
                ? { kind: "article", id: view.post.id }
                : { kind: "list" },
            )
          }
          onSave={(saved) => {
            savePost(saved);
            setView({ kind: "article", id: saved.id });
            toast(`Saved "${saved.title}"`);
          }}
        />
      </Sheet>
    );
  }

  if (view.kind === "article") {
    const article = posts.find((item) => item.id === view.id);
    if (!article) {
      return (
        <Sheet>
          <EmptyState
            title="Article not found"
            description="Return to the article list to pick another post."
            action={
              <Button variant="outline" onClick={() => setView({ kind: "list" })}>
                Back to list
              </Button>
            }
          />
        </Sheet>
      );
    }
    const author = getPerson(article.author);
    return (
      <Sheet>
        <SheetBar
          title={article.category}
          meta={`${article.readMinutes} min read · ${article.publishedAt}`}
        >
          <Button
            variant="outline"
            onClick={() =>
              setStatus(
                article.id,
                article.status === "published" ? "draft" : "published",
              )
            }
          >
            {article.status === "published" ? "Move to draft" : "Publish"}
          </Button>
          <Button
            variant="outline"
            onClick={() => handleDelete(article.id)}
          >
            <TrashIcon size={14} aria-hidden />
            Delete
          </Button>
          <Button
            variant="primary"
            onClick={() => setView({ kind: "editor", post: article })}
          >
            <PencilSimpleIcon size={14} aria-hidden />
            Edit article
          </Button>
        </SheetBar>
        <SheetSection className="space-y-6">
          <Breadcrumbs
            items={[
              { label: "Blog", onClick: () => setView({ kind: "list" }) },
              { label: article.title },
            ]}
          />
          <article className="mx-auto max-w-2xl space-y-5 py-2">
            <Status tone={toneByStatus[article.status]} className="text-xs capitalize">
              {article.status}
            </Status>
            <h2 className="text-3xl leading-tight">{article.title}</h2>
            <p className="text-base text-ink-muted">{article.excerpt}</p>
            <div className="flex items-center gap-3 border-y border-line py-3">
              <Avatar name={author.name} size="sm" />
              <div className="text-sm">
                <HoverCard
                  trigger={
                    <button
                      type="button"
                      className="font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {author.name}
                    </button>
                  }
                >
                  <div className="space-y-1">
                    <p className="font-medium text-ink">{author.name}</p>
                    <p className="text-xs text-ink-subtle">{author.title}</p>
                    <p className="text-xs text-ink-muted">{author.email}</p>
                  </div>
                </HoverCard>
                <p className="text-xs text-ink-subtle">
                  {author.title} · {article.publishedAt}
                </p>
              </div>
            </div>
            <div className="space-y-4 text-sm leading-7 text-ink [&_blockquote]:border-s-2 [&_blockquote]:border-line [&_blockquote]:ps-4 [&_blockquote]:text-ink-muted [&_h2]:pt-2 [&_h2]:text-lg [&_ul]:list-disc [&_ul]:ps-5">
              <Streamdown>{article.body}</Streamdown>
            </div>
          </article>
        </SheetSection>
      </Sheet>
    );
  }

  return (
    <Sheet>
      <SheetBar title="Articles" meta={`${posts.length} posts`}>
        <SearchField
          label="Search articles"
          value={query}
          onValueChange={(next) => {
            setQuery(next);
            setPage(1);
          }}
          className="w-48"
        />
        <Segmented
          label="Filter posts by status"
          value={filter}
          onValueChange={(next) => {
            setFilter(next);
            setPage(1);
          }}
          options={filters}
        />
        <Button
          variant="primary"
          onClick={() => setView({ kind: "editor", post: null })}
        >
          <PlusIcon size={15} aria-hidden />
          New article
        </Button>
      </SheetBar>
      {pageItems.length === 0 ? (
        <EmptyState
          title="No articles match your filter"
          description="Clear the search filter or start a new draft."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <ul className="divide-y divide-line">
          {pageItems.map((post) => {
            const author = getPerson(post.author);
            return (
              <li
                key={post.id}
                className="flex flex-wrap items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-sunken"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <Status tone={toneByStatus[post.status]} className="capitalize">
                      {post.status}
                    </Status>
                    <span className="text-ink-subtle">{post.category}</span>
                    <span className="text-ink-subtle tabular-nums">
                      {post.publishedAt} · {post.readMinutes} min read
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setView({ kind: "article", id: post.id })}
                    className="block text-start font-display text-lg font-title tracking-title text-ink hover:text-accent-ink"
                  >
                    {post.title}
                  </button>
                  <p className="max-w-2xl text-sm text-ink-subtle">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 pt-1 text-xs text-ink-muted">
                    <Avatar name={author.name} size="sm" />
                    <HoverCard
                      trigger={
                        <button
                          type="button"
                          className="font-medium hover:underline"
                        >
                          {author.name}
                        </button>
                      }
                    >
                      <div className="space-y-1">
                        <p className="font-medium text-ink">{author.name}</p>
                        <p className="text-xs text-ink-subtle">{author.title}</p>
                        <p className="text-xs text-ink-muted">{author.email}</p>
                      </div>
                    </HoverCard>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setView({ kind: "article", id: post.id })}
                  >
                    Read
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setView({ kind: "editor", post })}
                  >
                    Edit
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Pagination
        page={safePage}
        totalPages={totalPages}
        onPageChange={setPage}
        summary={`Showing ${pageItems.length} of ${filtered.length} articles`}
      />
    </Sheet>
  );
}
