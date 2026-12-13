import { describe, expect, it } from "vitest";
import { filterNotes, useNotes } from "@/features/notes/model/store";

describe("notes store", () => {
  it("creates, updates and filters workspace notes", () => {
    const store = useNotes.forTenant("northfold");
    const created = store.getState().createNote("decisions");
    store.getState().updateNote(created.id, { title: "Architecture note" });
    const matches = filterNotes(store.getState().notes, "decisions", "architecture");
    expect(matches.some((note) => note.id === created.id)).toBe(true);
    const removed = store.getState().removeNote(created.id);
    expect(removed?.title).toBe("Architecture note");
  });
});
