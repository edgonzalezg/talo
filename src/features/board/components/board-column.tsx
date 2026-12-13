"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import NumberFlow from "@number-flow/react";
import { PlusIcon } from "@phosphor-icons/react";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "@/shared/ui/icon-button";
import type { Card, ColumnId } from "../model/types";
import { SortableCard } from "./sortable-card";

interface BoardColumnProps {
  id: ColumnId;
  title: string;
  cards: readonly Card[];
  onOpen: (cardId: string) => void;
  onAdd: (column: ColumnId) => void;
}

/** Stage of work; the whole column accepts cards. */
export function BoardColumn({
  id,
  title,
  cards,
  onOpen,
  onAdd,
}: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <section
      aria-label={title}
      className="flex w-[80vw] max-w-sm shrink-0 snap-start flex-col border-e border-line last:border-e-0 sm:w-72 xl:w-auto xl:max-w-none xl:flex-1"
    >
      <header className="flex h-12 items-center justify-between gap-2 ps-4 pe-2">
        <h3 className="text-sm">
          {title}
          <span className="ms-2 font-sans font-normal tracking-normal text-ink-subtle tabular-nums">
            <NumberFlow value={cards.length} />
          </span>
        </h3>
        <IconButton
          label={`Add a card to ${title}`}
          size="icon-sm"
          onClick={() => onAdd(id)}
        >
          <PlusIcon size={14} />
        </IconButton>
      </header>
      <SortableContext
        items={cards.map((card) => card.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul
          ref={setNodeRef}
          className={cn(
            "flex min-h-40 flex-1 flex-col gap-2 px-3 pt-1 pb-4 transition-colors duration-150",
            isOver && "bg-sunken",
          )}
        >
          {cards.map((card) => (
            <SortableCard
              key={card.id}
              card={card}
              done={id === "done"}
              onOpen={onOpen}
            />
          ))}
          {cards.length === 0 && (
            <li className="px-1 py-2 text-sm text-ink-subtle">
              Drop a card here.
            </li>
          )}
        </ul>
      </SortableContext>
    </section>
  );
}
