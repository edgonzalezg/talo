import { SAMPLE_NOW } from "@/shared/lib/clock";
import { formatDate } from "@/shared/lib/format";
import { currentPerson } from "@/shared/lib/people";
import { Avatar } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { BackButton } from "@/shared/ui/split-view";
import { useInbox } from "../model/store";
import type { MailThread } from "../model/types";
import { ReplyForm } from "./reply-form";

interface MailDetailProps {
  thread: MailThread;
  onBack: () => void;
  onArchive: () => void;
  onMarkUnread: () => void;
}

/** Whole conversation with its answer box. */
export function MailDetail({
  thread,
  onBack,
  onArchive,
  onMarkUnread,
}: MailDetailProps) {
  const reply = useInbox((state) => state.reply);

  return (
    <article
      key={thread.id}
      aria-label={thread.subject}
      className="flex min-w-0 animate-appear flex-col p-5 lg:px-8"
    >
      <BackButton onClick={onBack}>All conversations</BackButton>
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div className="min-w-0">
          <h2 className="text-lg leading-6">{thread.subject}</h2>
          <p className="text-sm text-ink-subtle">
            {thread.contact}, {thread.company}
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={onMarkUnread}>
            Mark unread
          </Button>
          <Button size="sm" onClick={onArchive}>
            {thread.archived ? "Move to inbox" : "Archive"}
          </Button>
        </div>
      </header>
      <ol className="flex-1">
        {thread.messages.map(({ id, from, at, body }) => (
          <li
            key={id}
            className="flex animate-appear gap-3 border-b border-line-faint py-5 last:border-b-0"
          >
            <Avatar name={from} decorative />
            <div className="min-w-0 flex-1 text-sm">
              <p className="flex items-baseline justify-between gap-4">
                <span className="font-medium">{from}</span>
                <time dateTime={at} className="text-xs text-ink-subtle">
                  {formatDate(at, "MMM d, h:mm a")}
                </time>
              </p>
              <p className="mt-1 max-w-prose leading-6 whitespace-pre-line text-ink-muted">
                {body}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <ReplyForm
        contact={thread.contact}
        onSend={(body) =>
          reply(thread.id, {
            id: crypto.randomUUID(),
            from: currentPerson.name,
            at: SAMPLE_NOW,
            body,
            sent: true,
          })
        }
      />
    </article>
  );
}
