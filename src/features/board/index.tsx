"use client";

import {
  closestCorners,
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { PlusIcon } from "@phosphor-icons/react";
import { useId, useRef, useState } from "react";
import { usePeople } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Select } from "@/shared/ui/select";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { BoardCard } from "./components/board-card";
import { BoardColumn } from "./components/board-column";
import { CardDrawer, type CardTarget } from "./components/card-drawer";
import { findColumn } from "./model/order";
import { useBoard } from "./model/store";
import { type BoardOrder, columns } from "./model/types";

const EVERYONE = "everyone";

/** Kanban board: drag cards between stages or open one to edit it. */
export function Board() {
  const people = usePeople();
  const { title, cards, order, move, restore } = useBoard();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [target, setTarget] = useState<CardTarget | null>(null);
  const [assignee, setAssignee] = useState(EVERYONE);
  const orderBeforeDrag = useRef<BoardOrder>(order);
  const contextId = useId();

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      keyboardCodes: { start: ["Space"], cancel: ["Escape"], end: ["Space"] },
    }),
  );

  const moveAcrossColumns = ({ active, over }: DragOverEvent) => {
    if (!over) return;
    const from = findColumn(order, String(active.id));
    const to = findColumn(order, String(over.id));
    if (from !== to) move(String(active.id), String(over.id));
  };

  const finishDrag = ({ active, over }: DragEndEvent) => {
    if (over) move(String(active.id), String(over.id));
    setActiveId(null);
  };

  const isVisible = (cardId: string) =>
    assignee === EVERYONE || cards[cardId].assignee === assignee;

  const openCount = columns
    .filter((column) => column.id !== "done")
    .reduce((total, column) => total + order[column.id].length, 0);

  return (
    <Sheet>
      <SheetBar title={title} meta={`${openCount} open cards`}>
        <Select
          label="Filter by person"
          options={[
            { value: EVERYONE, label: "Everyone" },
            ...people.map(({ id, name }) => ({ value: id, label: name })),
          ]}
          value={assignee}
          onValueChange={setAssignee}
          className="w-44"
        />
        <Button variant="primary" onClick={() => setTarget({ column: "todo" })}>
          <PlusIcon size={16} aria-hidden />
          Add card
        </Button>
      </SheetBar>
      <DndContext
        id={contextId}
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={({ active }) => {
          orderBeforeDrag.current = order;
          setActiveId(String(active.id));
        }}
        onDragOver={moveAcrossColumns}
        onDragEnd={finishDrag}
        onDragCancel={() => {
          restore(orderBeforeDrag.current);
          setActiveId(null);
        }}
      >
        <ScrollArea className="flex min-h-[calc(100dvh-15rem)] snap-x max-sm:snap-mandatory">
          {columns.map((column) => (
            <BoardColumn
              key={column.id}
              id={column.id}
              title={column.title}
              cards={order[column.id].filter(isVisible).map((id) => cards[id])}
              onOpen={(cardId) => setTarget({ cardId })}
              onAdd={(id) => setTarget({ column: id })}
            />
          ))}
        </ScrollArea>
        <DragOverlay
          dropAnimation={{
            duration: 180,
            easing: "cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          {activeId && (
            <BoardCard
              card={cards[activeId]}
              done={findColumn(order, activeId) === "done"}
              lifted
            />
          )}
        </DragOverlay>
      </DndContext>
      <CardDrawer target={target} onClose={() => setTarget(null)} />
    </Sheet>
  );
}
