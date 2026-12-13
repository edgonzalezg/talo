"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/shared/lib/cn";
import { ContextMenu } from "@/shared/ui/menu";
import type { Card } from "../model/types";
import { BoardCard } from "./board-card";
import { CardMenu } from "./card-menu";

interface SortableCardProps {
  card: Card;
  done: boolean;
  onOpen: (cardId: string) => void;
}

/** Card that can be dragged, lifted with Space or opened with Enter. */
export function SortableCard({ card, done, onOpen }: SortableCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn(isDragging && "opacity-40")}
    >
      <ContextMenu
        trigger={
          <div
            {...attributes}
            {...listeners}
            aria-label={card.title}
            onClick={() => onOpen(card.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter") onOpen(card.id);
              else listeners?.onKeyDown?.(event);
            }}
            className="cursor-pointer touch-manipulation rounded-md"
          >
            <BoardCard card={card} done={done} />
          </div>
        }
      >
        <CardMenu card={card} onOpen={() => onOpen(card.id)} />
      </ContextMenu>
    </li>
  );
}
