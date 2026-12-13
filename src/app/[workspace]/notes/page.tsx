import { Notes } from "@/features/notes";
import { notesManifest } from "@/features/notes/manifest";
import { Page } from "@/shell/page";

/** Notes route. */
export default function NotesPage() {
  return (
    <Page app={notesManifest}>
      <Notes />
    </Page>
  );
}
