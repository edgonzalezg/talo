import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { mailThreads } from "../data";
import type { Mail, MailThread } from "./types";

interface InboxState {
  threads: readonly MailThread[];
  /** Changes whether a conversation is unread or archived. */
  mark: (
    id: string,
    changes: Partial<Pick<MailThread, "unread" | "archived">>,
  ) => void;
  /** Adds a message at the end and moves the conversation to the top. */
  reply: (id: string, message: Mail) => void;
}

/** Conversations with people outside the workspace. */
export const useInbox = createTenantStore<InboxState>((tenantId) => (set) => ({
  threads: mailThreads[tenantId],
  mark: (id, changes) =>
    set(({ threads }) => ({
      threads: threads.map((thread) =>
        thread.id === id ? { ...thread, ...changes } : thread,
      ),
    })),
  reply: (id, message) =>
    set(({ threads }) => {
      const thread = threads.find((item) => item.id === id);
      if (!thread) return { threads };
      return {
        threads: [
          { ...thread, messages: [...thread.messages, message] },
          ...threads.filter((item) => item !== thread),
        ],
      };
    }),
}));

/** Finds conversations by subject, person, company or text. */
export function searchThreads(threads: readonly MailThread[], query: string) {
  const text = query.trim().toLowerCase();
  return threads.filter(({ subject, contact, company, messages }) =>
    [subject, contact, company, ...messages.map(({ body }) => body)].some(
      (value) => value.toLowerCase().includes(text),
    ),
  );
}
