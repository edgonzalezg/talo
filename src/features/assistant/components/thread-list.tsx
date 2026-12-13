"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useId, useState } from "react";
import { toast } from "sonner";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/field";
import { ContextMenu, MenuItem, MenuSeparator } from "@/shared/ui/menu";
import { MovingMark } from "@/shared/ui/motion";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { SearchField } from "@/shared/ui/search-field";
import { groupThreads } from "../model/history";
import { type Thread, useAssistant } from "../model/store";

interface ThreadItemProps {
  thread: Thread;
  markGroup: string;
  onOpen: () => void;
}

/** Thread in the list; its menu renames or deletes it. */
function ThreadItem({ thread, markGroup, onOpen }: ThreadItemProps) {
  const { activeId, rename, remove, restore } = useAssistant();
  const [editing, setEditing] = useState(false);
  const { id, title } = thread;
  const active = id === activeId;

  const saveTitle = (value: string) => {
    if (value.trim()) rename(id, value.trim());
    setEditing(false);
  };

  const deleteThread = () => {
    remove(id);
    toast("Thread deleted", {
      action: { label: "Undo", onClick: () => restore(thread) },
    });
  };

  if (editing) {
    return (
      <Input
        autoFocus
        aria-label="Thread name"
        defaultValue={title ?? ""}
        onFocus={(event) => event.currentTarget.select()}
        onBlur={(event) => saveTitle(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") saveTitle(event.currentTarget.value);
          if (event.key === "Escape") setEditing(false);
        }}
      />
    );
  }

  return (
    <>
      {active && <MovingMark group={markGroup} className="rounded-md bg-hover" />}
      <ContextMenu
        trigger={
          <button
            type="button"
            aria-current={active || undefined}
            onClick={onOpen}
            onDoubleClick={() => setEditing(true)}
            className={cn(
              "relative h-9 w-full truncate rounded-md px-2 text-start text-sm text-ink-muted transition-colors duration-150 hover:text-ink",
              active && "font-medium text-ink",
            )}
          >
            {title ?? "New thread"}
          </button>
        }
      >
        <MenuItem onClick={onOpen}>Open</MenuItem>
        <MenuItem onClick={() => setEditing(true)}>Rename</MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger" onClick={deleteThread}>
          Delete
        </MenuItem>
      </ContextMenu>
    </>
  );
}

interface ThreadListProps {
  /** Shows it on small screens and hides it on large ones. */
  toggled: boolean;
  /** Runs after a thread is opened on a small screen. */
  onPick: () => void;
}

/** Threads by day, with search and the button that starts another one. */
export function ThreadList({ toggled, onPick }: ThreadListProps) {
  const { threads, start, open } = useAssistant();
  const [search, setSearch] = useState("");
  const markGroup = useId();
  const groups = groupThreads(threads, search);

  return (
    <aside
      aria-label="Threads"
      className={cn(
        "w-64 shrink-0 flex-col border-e border-line bg-surface max-lg:absolute max-lg:inset-y-0 max-lg:start-0 max-lg:z-20 max-lg:shadow-raised",
        toggled ? "flex animate-appear lg:hidden" : "hidden lg:flex",
      )}
    >
      <div className="grid gap-2 border-b border-line p-3">
        <Button
          onClick={() => {
            start();
            onPick();
          }}
        >
          <PlusIcon size={14} weight="bold" aria-hidden />
          New thread
        </Button>
        <SearchField label="Search threads" value={search} onValueChange={setSearch} />
      </div>
      <ScrollArea axis="y" className="min-h-0 flex-1 p-3">
        {groups.map((group) => (
          <section key={group.title} className="mb-5">
            <h3 className="mb-1 px-2 font-sans text-xs font-normal text-ink-subtle">
              {group.title}
            </h3>
            <ul aria-label={group.title} className="flex flex-col gap-0.5">
              {group.threads.map((thread) => (
                <li
                  key={thread.id}
                  className="relative transition-[opacity,translate] duration-250 ease-out starting:-translate-y-1.5 starting:opacity-0"
                >
                  <ThreadItem
                    thread={thread}
                    markGroup={markGroup}
                    onOpen={() => {
                      open(thread.id);
                      onPick();
                    }}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
        {groups.length === 0 && (
          <p className="px-2 text-sm text-ink-subtle">No thread has that name.</p>
        )}
      </ScrollArea>
    </aside>
  );
}
