"use client";

import { PlusIcon, PushPinIcon, TrashIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { getPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { Field, Input } from "@/shared/ui/field";
import { PickList } from "@/shared/ui/pick-list";
import { RichEditor } from "@/shared/ui/rich-editor";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Select } from "@/shared/ui/select";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { BackButton, SplitView } from "@/shared/ui/split-view";
import { Status } from "@/shared/ui/status";
import { filterNotes, useNotes } from "./model/store";
import type { NoteFolder } from "./model/types";

type FolderFilter = "all" | NoteFolder;

const folders: readonly { value: FolderFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "meetings", label: "Meetings" },
  { value: "specs", label: "Specs" },
  { value: "decisions", label: "Decisions" },
];

const folderSelectOptions: readonly { value: NoteFolder; label: string }[] = [
  { value: "meetings", label: "Meetings" },
  { value: "specs", label: "Specs" },
  { value: "decisions", label: "Decisions" },
];

/** Workspace notebook with folder filters and a rich text editor. */
export function Notes() {
  const { notes, createNote, updateNote, removeNote, restoreNote } = useNotes();
  const [folder, setFolder] = useState<FolderFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(notes[0]?.id ?? null);
  const [showDetail, setShowDetail] = useState(false);

  const visible = filterNotes(notes, folder, query);
  const active =
    visible.find((note) => note.id === selectedId) ?? visible[0] ?? null;

  const handleNew = () => {
    const created = createNote(folder === "all" ? "meetings" : folder);
    setSelectedId(created.id);
    setShowDetail(true);
    toast("Created a new note");
  };

  const handleDelete = (id: string) => {
    const deleted = removeNote(id);
    if (!deleted) return;
    setShowDetail(false);
    toast(`Deleted "${deleted.title}"`, {
      action: { label: "Undo", onClick: () => restoreNote(deleted) },
    });
  };

  return (
    <Sheet>
      <SheetBar title="Notebook" meta={`${notes.length} notes`}>
        <Segmented
          label="Filter notes by folder"
          value={folder}
          onValueChange={setFolder}
          options={folders}
        />
        <Button variant="primary" onClick={handleNew}>
          <PlusIcon size={15} aria-hidden />
          New note
        </Button>
      </SheetBar>
      <SplitView
        showDetail={showDetail}
        list={
          <div className="flex flex-col">
            <div className="border-b border-line p-3">
              <SearchField
                label="Search title or text"
                value={query}
                onValueChange={setQuery}
              />
            </div>
            {visible.length === 0 ? (
              <EmptyState
                title="No notes found"
                description="Clear your search or start a fresh note."
                action={
                  <Button variant="outline" onClick={handleNew}>
                    New note
                  </Button>
                }
              />
            ) : (
              <PickList
                label="Notes"
                items={visible}
                selectedId={active?.id}
                onSelect={(id) => {
                  setSelectedId(id);
                  setShowDetail(true);
                }}
                renderItem={(note) => (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-medium text-ink">
                        {note.title}
                      </span>
                      {note.pinned && (
                        <PushPinIcon
                          size={13}
                          aria-label="Pinned"
                          className="shrink-0 text-accent-ink"
                        />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs text-ink-subtle">
                      <span className="capitalize">{note.folder}</span>
                      <span className="tabular-nums">{note.updatedAt}</span>
                    </div>
                  </div>
                )}
              />
            )}
          </div>
        }
        detail={
          active ? (
            <SheetSection className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <BackButton onClick={() => setShowDetail(false)}>
                  All notes
                </BackButton>
                <Status tone={active.pinned ? "accent" : "neutral"} className="text-xs">
                  Updated {active.updatedAt} · {getPerson(active.author).name}
                </Status>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      updateNote(active.id, { pinned: !active.pinned })
                    }
                  >
                    <PushPinIcon size={14} aria-hidden />
                    {active.pinned ? "Unpin" : "Pin"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(active.id)}
                  >
                    <TrashIcon size={14} aria-hidden />
                    Delete
                  </Button>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-[1fr_11rem]">
                <Field label="Title">
                  <Input
                    value={active.title}
                    onChange={(event) =>
                      updateNote(active.id, { title: event.target.value })
                    }
                  />
                </Field>
                <Field label="Folder" customControl>
                  <Select
                    options={folderSelectOptions}
                    value={active.folder}
                    onValueChange={(next) =>
                      updateNote(active.id, { folder: next as NoteFolder })
                    }
                  />
                </Field>
              </div>
              <RichEditor
                label="Note content"
                value={active.body}
                onChange={(body) => updateNote(active.id, { body })}
                minHeight="min-h-80"
              />
            </SheetSection>
          ) : (
            <EmptyState
              title="Pick a note"
              description="Select a document on the left or create a new one."
            />
          )
        }
      />
    </Sheet>
  );
}
