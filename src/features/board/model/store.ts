import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { boards } from "../data";
import { findColumn, moveCard } from "./order";
import type { BoardOrder, Card, ColumnId } from "./types";

interface BoardState {
  title: string;
  /** Start of every card id, such as `WR`. */
  prefix: string;
  cards: Record<string, Card>;
  order: BoardOrder;
  /** Moves a card over another card or column. */
  move: (cardId: string, targetId: string) => void;
  /** Puts back an order saved earlier, such as before a cancelled drag. */
  restore: (order: BoardOrder) => void;
  /** Creates or updates a card and places it in a column. */
  save: (card: Card, column: ColumnId) => void;
  remove: (cardId: string) => void;
}

/** Cards and their order on the board. */
export const useBoard = createTenantStore<BoardState>((tenantId) => (set) => {
  const { title, prefix, cards: seed, order: seedOrder } = boards[tenantId];
  return {
    title,
    prefix,
    cards: Object.fromEntries(seed.map((card) => [card.id, card])),
    order: seedOrder,
    move: (cardId, targetId) =>
      set(({ order }) => ({ order: moveCard(order, cardId, targetId) })),
    restore: (order) => set({ order }),
    save: (card, column) =>
      set(({ cards, order }) => ({
        cards: { ...cards, [card.id]: card },
        order:
          findColumn(order, card.id) === null
            ? { ...order, [column]: [card.id, ...order[column]] }
            : moveCard(order, card.id, column),
      })),
    remove: (cardId) =>
      set(({ cards, order }) => {
        const rest = { ...cards };
        delete rest[cardId];
        const column = findColumn(order, cardId);
        return {
          cards: rest,
          order: column
            ? { ...order, [column]: order[column].filter((id) => id !== cardId) }
            : order,
        };
      }),
  };
});

/** Returns the next free id, such as `WR-37`. */
export function nextCardId(prefix: string, cards: Record<string, Card>) {
  const numbers = Object.keys(cards).map((id) => Number(id.split("-")[1]));
  return `${prefix}-${Math.max(0, ...numbers) + 1}`;
}
