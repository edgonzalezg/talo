import { isSameDay, parseISO } from "date-fns";
import { sampleNow } from "@/shared/lib/clock";
import { cn } from "@/shared/lib/cn";
import { formatDate } from "@/shared/lib/format";
import { PickList } from "@/shared/ui/pick-list";
import type { MailThread } from "../model/types";

interface MailListProps {
  threads: readonly MailThread[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

/** Conversations with who wrote last and when. */
export function MailList({ threads, selectedId, onSelect }: MailListProps) {
  return (
    <PickList
      label="Conversations"
      items={threads}
      selectedId={selectedId}
      onSelect={onSelect}
      renderItem={({ subject, contact, unread, messages }) => {
        const last = messages[messages.length - 1];
        const today = isSameDay(parseISO(last.at), sampleNow());
        return (
          <>
            <span className="flex items-baseline gap-2">
              <span
                className={cn(
                  "min-w-0 flex-1 truncate",
                  unread ? "font-semibold" : "font-medium",
                )}
              >
                {contact}
                {unread && <span className="sr-only">, unread</span>}
              </span>
              {unread && (
                <span aria-hidden className="size-1.5 self-center bg-accent-mark" />
              )}
              <span className="text-xs text-ink-subtle tabular-nums">
                {formatDate(last.at, today ? "h:mm a" : "MMM d")}
              </span>
            </span>
            <span className="block truncate">{subject}</span>
            <span className="block truncate text-ink-subtle">{last.body}</span>
          </>
        );
      }}
    />
  );
}
