"use client";

import { ArrowLeftIcon } from "@phosphor-icons/react";
import { Streamdown } from "streamdown";
import { formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { useBlog } from "../model/store";
import type { BlogPost } from "../model/types";
import { PostStatus } from "./post-status";

interface ArticleProps {
  post: BlogPost;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

/** One article to read, with the actions on it. */
export function Article({ post, onBack, onEdit, onDelete }: ArticleProps) {
  const setStatus = useBlog((state) => state.setStatus);
  const published = post.status === "published";

  return (
    <Sheet>
      <SheetBar
        title={post.category}
        meta={<PostStatus status={post.status} />}
      >
        <Button variant="ghost" onClick={onDelete}>
          Delete
        </Button>
        <Button
          onClick={() => setStatus(post.id, published ? "draft" : "published")}
        >
          {published ? "Move to draft" : "Publish"}
        </Button>
        <Button variant="primary" onClick={onEdit}>
          Edit article
        </Button>
      </SheetBar>
      <SheetSection>
        <Button variant="ghost" onClick={onBack} className="-ms-3.5">
          <ArrowLeftIcon size={14} aria-hidden />
          All articles
        </Button>
        <article className="mx-auto max-w-2xl py-6">
          <h2 className="text-3xl leading-tight">{post.title}</h2>
          <p className="mt-3 text-ink-muted">{post.excerpt}</p>
          <p className="mt-4 border-b border-line pb-6 text-sm text-ink-subtle">
            {getPerson(post.author).name}, {formatDate(post.publishedAt)}.{" "}
            {post.readMinutes} min read.
          </p>
          <div className="space-y-4 pt-6 text-sm leading-7 [&_blockquote]:border-s-2 [&_blockquote]:border-line [&_blockquote]:ps-4 [&_blockquote]:text-ink-muted [&_h2]:pt-2 [&_h2]:text-lg [&_ul]:list-disc [&_ul]:ps-5">
            <Streamdown>{post.body}</Streamdown>
          </div>
        </article>
      </SheetSection>
    </Sheet>
  );
}
