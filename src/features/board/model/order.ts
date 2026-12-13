import { type BoardOrder, type ColumnId, columns } from "./types";

/** Finds the column that holds a card, or the column itself by its id. */
export function findColumn(order: BoardOrder, id: string): ColumnId | null {
  const match = columns.find(
    (column) => column.id === id || order[column.id].includes(id),
  );
  return match?.id ?? null;
}

/**
 * Moves a card over another card or over a column.
 *
 * @param targetId - Card to take the place of, or a column id to append to.
 * @returns The same object when nothing changes.
 */
export function moveCard(
  order: BoardOrder,
  cardId: string,
  targetId: string,
): BoardOrder {
  const from = findColumn(order, cardId);
  const to = findColumn(order, targetId);
  if (!from || !to || cardId === targetId) return order;

  const targetIndex = order[to].indexOf(targetId);
  if (from === to && targetIndex === -1) return order;

  const source = order[from].filter((id) => id !== cardId);
  const destination = from === to ? source : [...order[to]];
  const index = targetIndex === -1 ? destination.length : targetIndex;

  return {
    ...order,
    [from]: source,
    [to]: destination.toSpliced(index, 0, cardId),
  };
}
