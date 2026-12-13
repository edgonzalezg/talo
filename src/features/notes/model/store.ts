import { format } from "date-fns";
import { sampleNow } from "@/shared/lib/clock";
import { currentPerson } from "@/shared/lib/people";
import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialNotes } from "../data";
import type { NoteDoc, NoteFolder } from "./types";

interface NotesState {
  notes: readonly NoteDoc[];
  /** Creates a blank note in the chosen folder and returns its id. */
  createNote: (folder: NoteFolder) => NoteDoc;
  /** Updates title, body, folder or pin state of a note. */
  updateNote: (
    id: string,
    changes: Partial<Pick<NoteDoc, "title" | "body" | "folder" | "pinned">>,
  ) => void;
  /** Deletes a note and returns it so the caller can offer Undo. */
  removeNote: (id: string) => NoteDoc | undefined;
  /** Restores a removed note to the top of the list. */
  restoreNote: (note: NoteDoc) => void;
}

/** Workspace-scoped store for shared rich text notes. */
export const useNotes = createTenantStore<NotesState>((tenantId) => (set, get) => ({
  notes: initialNotes[tenantId],
  createNote: (folder) => {
    const note: NoteDoc = {
      id: `note-${crypto.randomUUID()}`,
      title: "Untitled note",
      folder,
      author: currentPerson.id,
      updatedAt: format(sampleNow(), "yyyy-MM-dd"),
      body: "## Notes\n\n",
    };
    set(({ notes }) => ({ notes: [note, ...notes] }));
    return note;
  },
  updateNote: (id, changes) =>
    set(({ notes }) => ({
      notes: notes.map((note) =>
        note.id === id
          ? {
              ...note,
              ...changes,
              updatedAt: format(sampleNow(), "yyyy-MM-dd"),
            }
          : note,
      ),
    })),
  removeNote: (id) => {
    const target = get().notes.find((note) => note.id === id);
    if (!target) return undefined;
    set(({ notes }) => ({ notes: notes.filter((note) => note.id !== id) }));
    return target;
  },
  restoreNote: (note) => set(({ notes }) => ({ notes: [note, ...notes] })),
}));

/** Filters notes by folder and search query. */
export function filterNotes(
  notes: readonly NoteDoc[],
  folder: "all" | NoteFolder,
  query: string,
) {
  const term = query.trim().toLowerCase();
  return notes.filter((note) => {
    if (folder !== "all" && note.folder !== folder) return false;
    if (!term) return true;
    return (
      note.title.toLowerCase().includes(term) ||
      note.body.toLowerCase().includes(term)
    );
  });
}
