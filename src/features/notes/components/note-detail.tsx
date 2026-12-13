"use client";

import { formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { Field, Input } from "@/shared/ui/field";
import { RichEditor } from "@/shared/ui/rich-editor";
import { Select } from "@/shared/ui/select";
import { SheetSection } from "@/shared/ui/sheet";
import { BackButton } from "@/shared/ui/split-view";
import { useNotes } from "../model/store";
import { type NoteDoc, type NoteFolder, noteFolders } from "../model/types";

interface NoteDetailProps {
  note: NoteDoc;
  onBack: () => void;
  onDelete: () => void;
}

/** One note, saved as it is written. */
export function NoteDetail({ note, onBack, onDelete }: NoteDetailProps) {
  const updateNote = useNotes((state) => state.updateNote);

  return (
    <SheetSection className="space-y-4">
      <BackButton onClick={onBack}>All notes</BackButton>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-subtle">
          {getPerson(note.author).name}, {formatDate(note.updatedAt)}
        </p>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => updateNote(note.id, { pinned: !note.pinned })}
          >
            {note.pinned ? "Unpin" : "Pin"}
          </Button>
          <Button size="sm" variant="ghost" onClick={onDelete}>
            Delete
          </Button>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_11rem]">
        <Field label="Title">
          <Input
            value={note.title}
            onChange={(event) =>
              updateNote(note.id, { title: event.target.value })
            }
          />
        </Field>
        <Field label="Folder" customControl>
          <Select
            options={noteFolders}
            value={note.folder}
            onValueChange={(folder) =>
              updateNote(note.id, { folder: folder as NoteFolder })
            }
          />
        </Field>
      </div>
      <RichEditor
        label="Note content"
        value={note.body}
        onChange={(body) => updateNote(note.id, { body })}
        minHeight="min-h-80"
      />
    </SheetSection>
  );
}
