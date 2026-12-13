"use client";

import { ArrowUpIcon, SlidersHorizontalIcon, StopIcon } from "@phosphor-icons/react";
import { type KeyboardEvent, type SubmitEvent, useState } from "react";
import { Beam } from "@/shared/ui/beam";
import { Button } from "@/shared/ui/button";
import { Textarea } from "@/shared/ui/field";
import { IconButton } from "@/shared/ui/icon-button";
import { Menu, MenuCheckboxItem } from "@/shared/ui/menu";
import { suggest } from "../model/suggest";
import {
  MAX_QUESTION_LENGTH,
  questions,
  type SourceId,
  sources,
} from "../model/types";
import { SuggestionList } from "./suggestion-list";

interface ComposerProps {
  busy: boolean;
  /** Parts of the workspace the next answer may read. */
  enabled: readonly SourceId[];
  onEnabledChange: (enabled: SourceId[]) => void;
  onSend: (text: string) => void;
  onStop: () => void;
}

/** Message box: Enter sends, Shift and Enter adds a line. */
export function Composer({
  busy,
  enabled,
  onEnabledChange,
  onSend,
  onStop,
}: ComposerProps) {
  const [text, setText] = useState("");
  const question = text.trim();

  const send = (value: string) => {
    if (!value || busy) return;
    onSend(value);
    setText("");
  };

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    send(question);
  };

  const sendOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const composing = event.nativeEvent.isComposing || event.keyCode === 229;
    if (event.key !== "Enter" || event.shiftKey || composing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  };

  const toggle = (id: SourceId, checked: boolean) =>
    onEnabledChange(
      checked ? [...enabled, id] : enabled.filter((item) => item !== id),
    );

  return (
    <div className="relative">
      <SuggestionList items={busy ? [] : suggest(text, questions)} onPick={send} />
      <Beam active={busy}>
        <form
          onSubmit={submit}
          className="rounded-lg border border-line-control bg-surface p-2 shadow-control transition-colors duration-150 focus-within:border-accent-mark"
        >
          <Textarea
            bare
            aria-label="Message"
            placeholder="Ask about your workspace"
            rows={2}
            maxLength={MAX_QUESTION_LENGTH}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={sendOnEnter}
            className="max-h-48 min-h-14 w-full px-2"
          />
          <div className="flex items-center justify-between gap-2">
            <Menu
              side="top"
              align="start"
              trigger={
                <Button variant="ghost" size="sm">
                  <SlidersHorizontalIcon size={16} aria-hidden />
                  {enabled.length === sources.length
                    ? "All sources"
                    : `${enabled.length} of ${sources.length} sources`}
                </Button>
              }
            >
              {sources.map(({ id, label }) => (
                <MenuCheckboxItem
                  key={id}
                  checked={enabled.includes(id)}
                  // One source must stay on, or there is nothing to answer from.
                  disabled={enabled.length === 1 && enabled.includes(id)}
                  onCheckedChange={(checked) => toggle(id, checked)}
                >
                  {label}
                </MenuCheckboxItem>
              ))}
            </Menu>
            {busy ? (
              <IconButton label="Stop" variant="outline" onClick={onStop}>
                <StopIcon size={14} weight="fill" />
              </IconButton>
            ) : (
              <IconButton
                label="Send"
                type="submit"
                variant="primary"
                disabled={!question}
              >
                <ArrowUpIcon size={16} weight="bold" />
              </IconButton>
            )}
          </div>
        </form>
      </Beam>
    </div>
  );
}
