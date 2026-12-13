import { formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import type { BlogPost } from "../model/types";
import { PostStatus } from "./post-status";

interface PostListProps {
  posts: readonly BlogPost[];
  onOpen: (id: string) => void;
}

/** Articles as rows that open when pressed. */
export function PostList({ posts, onOpen }: PostListProps) {
  return (
    <ul className="divide-y divide-line-faint">
      {posts.map((post) => (
        <li key={post.id}>
          <button
            type="button"
            onClick={() => onOpen(post.id)}
            className="grid w-full gap-x-6 gap-y-1 px-5 py-4 text-start -outline-offset-2 transition-colors hover:bg-sunken sm:grid-cols-[minmax(0,1fr)_auto]"
          >
            <span className="font-medium text-ink">{post.title}</span>
            <span className="text-sm sm:text-end">
              <PostStatus status={post.status} />
            </span>
            <span className="text-sm text-ink-subtle">{post.excerpt}</span>
            <span className="text-sm text-ink-subtle sm:text-end">
              {getPerson(post.author).name}, {formatDate(post.publishedAt, "MMM d")}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
