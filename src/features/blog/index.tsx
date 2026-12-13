"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { matchesTerm, paginate } from "@/shared/lib/list";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { Pagination } from "@/shared/ui/pagination";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { Article } from "./components/article";
import { PostEditor } from "./components/post-editor";
import { PostList } from "./components/post-list";
import { useBlog } from "./model/store";
import { type BlogPost, type PostStatus, postStates } from "./model/types";

type View =
  | { kind: "list" }
  | { kind: "article"; id: string }
  | { kind: "editor"; post: BlogPost | null };

const filters = [{ value: "all", label: "All" }, ...postStates] as const;

/** Articles of the workspace: the list, one to read and its editor. */
export function Blog() {
  const { posts, savePost, removePost, restorePost } = useBlog();
  const [filter, setFilter] = useState<PostStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<View>({ kind: "list" });

  const showList = () => setView({ kind: "list" });
  const open = (id: string) => setView({ kind: "article", id });

  if (view.kind === "editor") {
    const { post } = view;
    return (
      <Sheet>
        <SheetBar title={post ? "Edit article" : "New article"} />
        <PostEditor
          post={post}
          onCancel={() => (post ? open(post.id) : showList())}
          onSave={(saved) => {
            savePost(saved);
            open(saved.id);
            toast(`Saved "${saved.title}"`);
          }}
        />
      </Sheet>
    );
  }

  const article =
    view.kind === "article" && posts.find(({ id }) => id === view.id);
  if (article) {
    return (
      <Article
        post={article}
        onBack={showList}
        onEdit={() => setView({ kind: "editor", post: article })}
        onDelete={() => {
          removePost(article.id);
          showList();
          toast(`Deleted "${article.title}"`, {
            action: { label: "Undo", onClick: () => restorePost(article) },
          });
        }}
      />
    );
  }

  const drafts = posts.filter(({ status }) => status === "draft").length;
  const shown = paginate(
    posts.filter(
      ({ status, title, excerpt, category }) =>
        (filter === "all" || status === filter) &&
        matchesTerm(query, title, excerpt, category),
    ),
    page,
  );

  return (
    <Sheet>
      <SheetBar
        title={`${posts.length} articles`}
        meta={`${drafts} in draft`}
      >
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
          label="State"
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
          <PlusIcon size={16} aria-hidden />
          New article
        </Button>
      </SheetBar>
      {shown.items.length > 0 ? (
        <PostList posts={shown.items} onOpen={open} />
      ) : (
        <EmptyState
          title="No articles found"
          description="Nothing matches this search and state."
          action={
            <Button
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
            >
              Show all articles
            </Button>
          }
        />
      )}
      <Pagination
        page={shown.page}
        totalPages={shown.totalPages}
        onPageChange={setPage}
      />
    </Sheet>
  );
}
