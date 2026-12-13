import { Board } from "@/features/board";
import { boardManifest } from "@/features/board/manifest";
import { Page } from "@/shell/page";

/** Board route. */
export default function BoardPage() {
  return (
    <Page app={boardManifest}>
      <Board />
    </Page>
  );
}
