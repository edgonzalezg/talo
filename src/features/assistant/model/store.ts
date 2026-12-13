import { SAMPLE_NOW } from "@/shared/lib/clock";
import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { threadsByTenant } from "../data";
import type { AssistantMessage } from "./types";

export interface Thread {
  id: string;
  /** First question or a chosen name, or null while the thread is empty. */
  title: string | null;
  /** Local ISO date and time. */
  startedAt: string;
  messages: AssistantMessage[];
}

interface AssistantState {
  threads: Thread[];
  activeId: string;
  /** Opens an empty thread, reusing the one that is still empty. */
  start: () => void;
  open: (id: string) => void;
  rename: (id: string, title: string) => void;
  remove: (id: string) => void;
  /** Puts back a thread that was removed. */
  restore: (thread: Thread) => void;
  /** Stores the messages of a thread so it can be opened again. */
  saveMessages: (id: string, messages: AssistantMessage[]) => void;
}

/** Creates a thread without messages. */
function createEmptyThread(id: string = crypto.randomUUID()): Thread {
  return { id, title: null, startedAt: SAMPLE_NOW, messages: [] };
}

/** Returns the text of the first question in a thread. */
function getTitle(messages: readonly AssistantMessage[]) {
  const question = messages.find(({ role }) => role === "user");
  const part = question?.parts.find((item) => item.type === "text");
  return part?.type === "text" ? part.text : null;
}

/** Opens the empty thread of the list, adding one when there is none. */
function openEmpty(threads: Thread[]) {
  const empty = threads.find(({ messages }) => messages.length === 0);
  if (empty) return { threads, activeId: empty.id };
  const thread = createEmptyThread();
  return { threads: [thread, ...threads], activeId: thread.id };
}

/** Threads of the workspace and the one that is open. */
export const useAssistant = createTenantStore<AssistantState>(
  (tenantId) => (set) => ({
    // A fixed id, so server and client render the same first thread.
    threads: [createEmptyThread("new"), ...threadsByTenant[tenantId]],
    activeId: "new",
    start: () => set(({ threads }) => openEmpty(threads)),
    open: (activeId) => set({ activeId }),
    rename: (id, title) =>
      set(({ threads }) => ({
        threads: threads.map((thread) =>
          thread.id === id ? { ...thread, title } : thread,
        ),
      })),
    remove: (id) =>
      set(({ threads, activeId }) => {
        const rest = threads.filter((thread) => thread.id !== id);
        return id === activeId ? openEmpty(rest) : { threads: rest };
      }),
    restore: (thread) =>
      set(({ threads }) => ({
        threads: [...threads, thread].sort((a, b) =>
          b.startedAt.localeCompare(a.startedAt),
        ),
      })),
    saveMessages: (id, messages) =>
      set(({ threads }) => ({
        threads: threads.map((thread) =>
          thread.id === id
            ? { ...thread, messages, title: thread.title ?? getTitle(messages) }
            : thread,
        ),
      })),
  }),
);
