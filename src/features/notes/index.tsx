"use client";

import { PlusIcon, PushPinIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { formatDate } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { PickList } from "@/shared/ui/pick-list";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { SplitView } from "@/shared/ui/split-view";
import { NoteDetail } from "./components/note-detail";
import { filterNotes, useNotes } from "./model/store";
import { type NoteFolder, noteFolders } from "./model/types";

const filters = [{ value: "all", label: "All" }, ...noteFolders] as const;

/** Shared notes by folder, beside the one being written. */
export function Notes() {
  const { notes, createNote, removeNote, restoreNote } = useNotes();
  const [folder, setFolder] = useState<NoteFolder | "all">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(notes[0]?.id);
  const [showDetail, setShowDetail] = useState(false);

  const visible = filterNotes(notes, folder, query);
  const active = visible.find(({ id }) => id === selectedId) ?? visible[0];

  const open = (id: string) => {
    setSelectedId(id);
    setShowDetail(true);
  };

  return (
    <Sheet>
      <SheetBar title={`${notes.length} ${notes.length === 1 ? "note" : "notes"}`}>
        <Segmented
          label="Folder"
          value={folder}
          onValueChange={setFolder}
          options={filters}
        />
        <Button
          variant="primary"
          onClick={() => {
            setQuery("");
            open(createNote(folder === "all" ? "meetings" : folder).id);
          }}
        >
          <PlusIcon size={16} aria-hidden />
          New note
        </Button>
      </SheetBar>
      <SplitView
        showDetail={showDetail}
        list={
          <>
            <div className="border-b border-line p-3">
              <SearchField
                label="Search notes"
                value={query}
                onValueChange={setQuery}
              />
            </div>
            {visible.length === 0 && (
              <EmptyState
                title="No notes found"
                description="Try another word or folder."
              />
            )}
            <PickList
              label="Notes"
              items={visible}
              selectedId={active?.id}
              onSelect={open}
              renderItem={(note) => (
                <span className="grid gap-1">
                  <span className="flex items-center justify-between gap-2 font-medium text-ink">
                    <span className="truncate">{note.title}</span>
                    {note.pinned && (
                      <PushPinIcon
                        size={13}
                        aria-label="Pinned"
                        className="shrink-0 text-ink-subtle"
                      />
                    )}
                  </span>
                  <span className="text-xs text-ink-subtle">
                    {noteFolders.find(({ value }) => value === note.folder)?.label},{" "}
                    {formatDate(note.updatedAt, "MMM d")}
                  </span>
                </span>
              )}
            />
          </>
        }
        detail={
          active && (
            <NoteDetail
              note={active}
              onBack={() => setShowDetail(false)}
              onDelete={() => {
                removeNote(active.id);
                setShowDetail(false);
                toast(`Deleted "${active.title}"`, {
                  action: { label: "Undo", onClick: () => restoreNote(active) },
                });
              }}
            />
          )
        }
      />
    </Sheet>
  );
}
