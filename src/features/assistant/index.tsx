"use client";

import { useState } from "react";
import { Sheet } from "@/shared/ui/sheet";
import { Conversation } from "./components/conversation";
import { ThreadList } from "./components/thread-list";
import { useAssistant } from "./model/store";

/** Chat about the workspace, one thread at a time. */
export function Assistant() {
  const [toggled, setToggled] = useState(false);
  const thread = useAssistant(
    ({ threads, activeId }) =>
      threads.find(({ id }) => id === activeId) ?? threads[0],
  );

  return (
    <Sheet className="relative flex h-[calc(100dvh-4rem-3*var(--ds-spacing-inset))] lg:h-[calc(100dvh-4.5rem-3*var(--ds-spacing-inset))]">
      <ThreadList toggled={toggled} onPick={() => setToggled(false)} />
      <Conversation
        key={thread.id}
        thread={thread}
        onToggleThreads={() => setToggled(!toggled)}
      />
    </Sheet>
  );
}
