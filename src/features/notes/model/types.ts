export type NoteFolder = "meetings" | "specs" | "decisions";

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
