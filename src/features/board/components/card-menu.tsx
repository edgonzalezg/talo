"use client";

import { usePeople } from "@/shared/tenancy/tenant-context";
import {
  MenuCheckboxItem,
  MenuItem,
  MenuRadioGroup,
  MenuSeparator,
  Submenu,
} from "@/shared/ui/menu";
import { findColumn } from "../model/order";
import { useBoard } from "../model/store";
import { type Card, columns } from "../model/types";
import { useRemoveCard } from "../model/use-remove-card";

interface CardMenuProps {
  card: Card;
  onOpen: () => void;
}

/** Quick changes to a card without opening it. */
export function CardMenu({ card, onOpen }: CardMenuProps) {
  const people = usePeople();
  const { order, save } = useBoard();
  const removeCard = useRemoveCard();
  const column = findColumn(order, card.id) ?? "todo";

  return (
    <>
      <MenuItem onClick={onOpen}>Open</MenuItem>
      <Submenu label="Move to">
        <MenuRadioGroup
          value={column}
          onValueChange={(next) => save(card, next)}
          options={columns.map(({ id, title }) => ({ value: id, label: title }))}
        />
      </Submenu>
      <Submenu label="Assign to">
        <MenuRadioGroup
          value={card.assignee}
          onValueChange={(assignee) => save({ ...card, assignee }, column)}
          options={people.map(({ id, name }) => ({ value: id, label: name }))}
        />
      </Submenu>
      <MenuCheckboxItem
        checked={card.urgent}
        onCheckedChange={(urgent) => save({ ...card, urgent }, column)}
      >
        Urgent
      </MenuCheckboxItem>
      <MenuSeparator />
      <MenuItem tone="danger" onClick={() => removeCard(card)}>
        Delete
      </MenuItem>
    </>
  );
}
