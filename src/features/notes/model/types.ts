export const noteFolders = [
  { value: "meetings", label: "Meetings" },
  { value: "specs", label: "Specs" },
  { value: "decisions", label: "Decisions" },
] as const;

export type NoteFolder = (typeof noteFolders)[number]["value"];

/** Rich text document kept inside a workspace notebook. */
export interface NoteDoc {
  id: string;
  title: string;
  folder: NoteFolder;
  author: string;
  updatedAt: string;
  pinned?: boolean;
  body: string;
}
