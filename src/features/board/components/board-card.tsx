import { isBefore, parseISO, startOfDay } from "date-fns";
import type { ComponentProps } from "react";
import { sampleNow } from "@/shared/lib/clock";
import { cn } from "@/shared/lib/cn";
import { formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { Avatar } from "@/shared/ui/avatar";
import type { Card } from "../model/types";

interface BoardCardProps extends ComponentProps<"article"> {
  card: Card;
  done: boolean;
  /** Raises the card while it follows the pointer. */
  lifted?: boolean;
}

/** Card face: title first, then who has it and when it is due. */
export function BoardCard({
  card,
  done,
  lifted,
  className,
  ...props
}: BoardCardProps) {
  const late = !done && isBefore(parseISO(card.due), startOfDay(sampleNow()));

  return (
    <article
      className={cn(
        "rounded-md border border-line bg-surface p-3 text-sm transition-[border-color,box-shadow,translate,rotate,opacity] duration-200 ease-out hover:-translate-y-0.5 hover:border-line-control hover:shadow-control starting:translate-y-2 starting:opacity-0",
        lifted &&
          "rotate-1 cursor-grabbing border-line-control shadow-raised starting:translate-y-0 starting:rotate-0 starting:opacity-100",
        className,
      )}
      {...props}
    >
      <p className={cn("text-pretty", done ? "text-ink-subtle" : "font-medium")}>
        {card.title}
      </p>
      <footer className="mt-3 flex items-center justify-between gap-3 text-xs text-ink-subtle">
        <span className={cn("tabular-nums", late && "text-danger-ink")}>
          {card.urgent && !done && (
            <span className="font-medium text-ink">Urgent, </span>
          )}
          {formatDate(card.due, "MMM d")}
        </span>
        <Avatar name={getPerson(card.assignee).name} size="sm" />
      </footer>
    </article>
  );
}
