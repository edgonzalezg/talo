"use client";

import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/shared/ui/empty-state";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { SplitView } from "@/shared/ui/split-view";
import { MailDetail } from "./components/mail-detail";
import { MailList } from "./components/mail-list";
import { searchThreads, useInbox } from "./model/store";

const boxes = [
  { value: "open", label: "Open" },
  { value: "archived", label: "Archived" },
] as const;

/** Conversations with customers, as a list beside the open one. */
export function Inbox() {
  const { threads, mark } = useInbox();
  const [box, setBox] = useState<(typeof boxes)[number]["value"]>("open");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visible = searchThreads(threads, query).filter(
    ({ archived }) => archived === (box === "archived"),
  );
  const selected = visible.find(({ id }) => id === selectedId);
  const unread = threads.filter(
    (thread) => thread.unread && !thread.archived,
  ).length;

  const select = (id: string) => {
    setSelectedId(id);
    mark(id, { unread: false });
  };

  const archive = (id: string, archived: boolean) => {
    mark(id, { archived });
    setSelectedId(null);
    toast(archived ? "Conversation archived" : "Moved to the inbox", {
      action: {
        label: "Undo",
        onClick: () => mark(id, { archived: !archived }),
      },
    });
  };

  return (
    <Sheet>
      <SheetBar
        title={unread === 0 ? "All read" : `${unread} unread`}
        meta={`${visible.length} in this list`}
      >
        <SearchField
          label="Search messages"
          value={query}
          onValueChange={setQuery}
          className="w-56"
        />
        <Segmented
          label="Box"
          value={box}
          onValueChange={setBox}
          options={boxes}
        />
      </SheetBar>
      {visible.length === 0 ? (
        <EmptyState
          title="Nothing here"
          description={
            query
              ? "No conversation has those words."
              : "New messages from customers show up in this list."
          }
        />
      ) : (
        <SplitView
          showDetail={Boolean(selected)}
          list={
            <MailList
              threads={visible}
              selectedId={selected?.id}
              onSelect={select}
            />
          }
          detail={
            selected ? (
              <MailDetail
                thread={selected}
                onBack={() => setSelectedId(null)}
                onArchive={() => archive(selected.id, !selected.archived)}
                onMarkUnread={() => {
                  mark(selected.id, { unread: true });
                  setSelectedId(null);
                }}
              />
            ) : (
              <EmptyState
                title="Pick a conversation"
                description="It opens here, with the box to answer it."
              />
            )
          }
        />
      )}
    </Sheet>
  );
}
