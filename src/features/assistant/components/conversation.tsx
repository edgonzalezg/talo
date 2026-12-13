"use client";

import { useChat } from "@ai-sdk/react";
import { ArrowDownIcon, SidebarSimpleIcon } from "@phosphor-icons/react";
import { DefaultChatTransport } from "ai";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useStickToBottom } from "use-stick-to-bottom";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { IconButton } from "@/shared/ui/icon-button";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { type Thread, useAssistant } from "../model/store";
import { type AssistantMessage, type SourceId, sourceIds } from "../model/types";
import { Composer } from "./composer";
import { Message } from "./message";
import { Orb } from "./orb";
import { Welcome } from "./welcome";

interface ConversationProps {
  thread: Thread;
  onToggleThreads: () => void;
}

/** Open thread: messages, progress and the message box. */
export function Conversation({ thread, onToggleThreads }: ConversationProps) {
  const { id: workspace } = useTenant();
  const [transport] = useState(
    () =>
      new DefaultChatTransport<AssistantMessage>({
        api: "/api/chat",
        body: { workspace },
      }),
  );
  const [enabled, setEnabled] = useState<readonly SourceId[]>(sourceIds);
  const saveMessages = useAssistant((state) => state.saveMessages);
  const { scrollRef, contentRef, isAtBottom, scrollToBottom } = useStickToBottom({
    initial: "instant",
  });
  const { messages, sendMessage, status, stop, error, regenerate } =
    useChat<AssistantMessage>({
      id: thread.id,
      messages: thread.messages,
      transport,
      onFinish: ({ messages: finished }) => saveMessages(thread.id, finished),
    });

  const busy = status === "submitted" || status === "streaming";
  const body = { sources: enabled };
  const ask = (text: string) => {
    void sendMessage({ text }, { body });
    void scrollToBottom();
  };
  const retry = () => void regenerate({ body });

  return (
    <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
      <header className="flex items-center gap-2 border-b border-line px-3 py-2">
        <IconButton label="Show or hide threads" onClick={onToggleThreads}>
          <SidebarSimpleIcon size={18} />
        </IconButton>
        <h2 className="truncate text-sm">{thread.title ?? "New thread"}</h2>
      </header>
      <ScrollArea
        axis="y"
        viewportRef={scrollRef}
        role="log"
        aria-label="Conversation"
        aria-busy={busy}
        tabIndex={0}
        className="min-h-0 flex-1 scroll-auto -outline-offset-2"
      >
        <div
          ref={contentRef}
          className="mx-auto flex min-h-full max-w-2xl flex-col gap-8 px-5 py-8"
        >
          {messages.length === 0 && <Welcome onAsk={ask} />}
          {messages.map((message, index) => {
            const last = index === messages.length - 1;
            return (
              <Message
                key={message.id}
                message={message}
                streaming={status === "streaming" && last}
                onRetry={last && !busy ? retry : undefined}
              />
            );
          })}
          {busy && (
            <p className="flex items-center gap-2.5 text-sm text-ink-subtle">
              <Orb
                activity={status === "submitted" ? "thinking" : "writing"}
                size={20}
              />
              {status === "submitted" ? "Looking through your workspace" : "Writing"}
            </p>
          )}
          {error && (
            <div
              role="alert"
              className="flex items-center justify-between gap-4 border-s-2 border-danger ps-4 text-sm"
            >
              <p>The answer did not arrive. Check your connection.</p>
              <Button size="sm" onClick={retry}>
                Try again
              </Button>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="relative mx-auto w-full max-w-2xl px-5 pb-5">
        <AnimatePresence>
          {!isAtBottom && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="absolute inset-x-0 bottom-full mb-3 flex justify-center"
            >
              <IconButton
                label="Go to the last message"
                variant="outline"
                onClick={() => void scrollToBottom()}
              >
                <ArrowDownIcon size={16} />
              </IconButton>
            </motion.div>
          )}
        </AnimatePresence>
        <Composer
          busy={busy}
          enabled={enabled}
          onEnabledChange={setEnabled}
          onSend={ask}
          onStop={() => void stop()}
        />
      </div>
    </div>
  );
}
