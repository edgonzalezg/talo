"use client";

import { type ReactNode, useId } from "react";
import { cn } from "@/shared/lib/cn";
import { MovingMark } from "../motion";

interface PickListProps<Item extends { id: string }> {
  /** Accessible name of the list. */
  label: string;
  items: readonly Item[];
  selectedId?: string | null;
  onSelect: (id: string) => void;
  renderItem: (item: Item) => ReactNode;
}

/** Rows to pick from; the open one carries the accent bar. */
export function PickList<Item extends { id: string }>({
  label,
  items,
  selectedId,
  onSelect,
  renderItem,
}: PickListProps<Item>) {
  const markGroup = useId();

  return (
    <ul aria-label={label} className="stagger">
      {items.map((item) => {
        const selected = item.id === selectedId;
        return (
          <li key={item.id} className="border-b border-line-faint">
            <button
              type="button"
              aria-current={selected || undefined}
              onClick={() => onSelect(item.id)}
              className={cn(
                "relative block w-full px-5 py-3 text-start text-sm -outline-offset-2 transition-colors duration-150 hover:bg-sunken",
                selected && "bg-sunken",
              )}
            >
              {selected && (
                <MovingMark
                  group={markGroup}
                  className="inset-y-3 end-auto w-1 bg-accent-mark"
                />
              )}
              {renderItem(item)}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
