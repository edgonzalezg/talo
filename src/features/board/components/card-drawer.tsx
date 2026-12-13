"use client";

import { toast } from "sonner";
import { currentPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { findColumn } from "../model/order";
import { nextCardId, useBoard } from "../model/store";
import type { ColumnId } from "../model/types";
import { useRemoveCard } from "../model/use-remove-card";
import { CardForm, type CardFormValues } from "./card-form";

/** Which card the drawer edits, or the column a new card goes to. */
export type CardTarget = { cardId: string } | { column: ColumnId };

interface CardDrawerProps {
  target: CardTarget | null;
  onClose: () => void;
}

/** Creates a card or edits an existing one beside the board. */
export function CardDrawer({ target, onClose }: CardDrawerProps) {
  const { prefix, cards, order, save } = useBoard();
  const remove = useRemoveCard();
  const card = target && "cardId" in target ? cards[target.cardId] : undefined;

  const column: ColumnId = card
    ? (findColumn(order, card.id) ?? "todo")
    : target && "column" in target
      ? target.column
      : "todo";

  const submit = ({ column: nextColumn, ...values }: CardFormValues) => {
    save({ ...values, id: card?.id ?? nextCardId(prefix, cards) }, nextColumn);
    toast(card ? "Card updated" : "Card added");
    onClose();
  };

  const removeCard = () => {
    if (!card) return;
    remove(card);
    onClose();
  };

  return (
    <Drawer
      open={target !== null}
      onOpenChange={(open) => !open && onClose()}
      title={card ? card.id : "New card"}
    >
      <div className="flex flex-1 flex-col p-6">
        <CardForm
          key={card?.id ?? column}
          defaultValues={{
            title: card?.title ?? "",
            notes: card?.notes ?? "",
            assignee: card?.assignee ?? currentPerson.id,
            due: card?.due ?? "2026-12-21",
            urgent: card?.urgent ?? false,
            column,
          }}
          submitLabel={card ? "Save changes" : "Add card"}
          onSubmit={submit}
          secondaryAction={
            card && (
              <Button
                variant="ghost"
                onClick={removeCard}
                className="-ms-3.5 text-danger-ink hover:text-danger-ink"
              >
                Delete card
              </Button>
            )
          }
        />
      </div>
    </Drawer>
  );
}
