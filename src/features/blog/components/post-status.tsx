import { Status, type StatusTone } from "@/shared/ui/status";
import { type PostStatus as PostState, postStates } from "../model/types";

const tones: Record<PostState, StatusTone> = {
  published: "success",
  draft: "accent",
  archived: "neutral",
};

/** Whether an article is public, a draft or archived. */
export function PostStatus({ status }: { status: PostState }) {
  return (
    <Status tone={tones[status]}>
      {postStates.find(({ value }) => value === status)?.label}
    </Status>
  );
}
