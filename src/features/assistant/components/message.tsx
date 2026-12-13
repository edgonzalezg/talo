"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Streamdown } from "streamdown";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import { type AssistantMessage, sources } from "../model/types";
import { answerComponents } from "./answer-table";
import { MessageActions } from "./message-actions";
import { Reasoning } from "./reasoning";

/** Joins the parts of one kind into a single text. */
function getText(message: AssistantMessage, type: "text" | "reasoning") {
  return message.parts
    .map((part) => (part.type === type ? part.text : ""))
    .join("");
}

/** Link to the page an answer was read from. */
function SourceLink({ message }: { message: AssistantMessage }) {
  const part = message.parts.find((item) => item.type === "data-source");
  const source = sources.find(({ id }) => id === part?.data.id);
  if (!source) return null;
  return (
    <p className="mb-3 animate-appear text-ink-subtle">
      Read from{" "}
      <WorkspaceLink
        href={source.href}
        className="inline-flex items-center gap-0.5 font-medium text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-current"
      >
        {source.label}
        <ArrowUpRightIcon size={12} aria-hidden />
      </WorkspaceLink>
    </p>
  );
}

interface MessageProps {
  message: AssistantMessage;
  streaming: boolean;
  onRetry?: () => void;
}

/** One turn: questions sit on a tint, answers read as plain text. */
export function Message({ message, streaming, onRetry }: MessageProps) {
  const text = getText(message, "text");

  if (message.role === "user") {
    return (
      <p className="ms-auto max-w-[80%] origin-bottom-right animate-page rounded-lg bg-hover px-4 py-2.5 text-sm wrap-anywhere whitespace-pre-wrap">
        {text}
      </p>
    );
  }

  const reasoning = getText(message, "reasoning");
  return (
    <article className="min-w-0 animate-page text-sm leading-6">
      <SourceLink message={message} />
      {reasoning && <Reasoning text={reasoning} thinking={streaming && !text} />}
      <Streamdown
        mode={streaming ? "streaming" : "static"}
        isAnimating={streaming}
        controls={false}
        components={answerComponents}
      >
        {text}
      </Streamdown>
      {!streaming && text && (
        <>
          <MessageActions text={text} onRetry={onRetry} />
          {message.metadata?.sample && (
            <p className="mt-1 text-xs text-ink-subtle">
              Sample answer, no model is connected.
            </p>
          )}
        </>
      )}
    </article>
  );
}
