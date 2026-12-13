import { toast } from "sonner";
import { findColumn } from "./order";
import { useBoard } from "./store";
import type { Card } from "./types";

/** Returns a function that deletes a card and offers to put it back. */
export function useRemoveCard() {
  const { order, remove, save, restore } = useBoard();

  return (card: Card) => {
    remove(card.id);
    toast("Card deleted", {
      action: {
        label: "Undo",
        onClick: () => {
          save(card, findColumn(order, card.id) ?? "todo");
          restore(order);
        },
      },
    });
  };
}
