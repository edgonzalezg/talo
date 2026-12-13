"use client";

import {
  CodeIcon,
  ListBulletsIcon,
  QuotesIcon,
  TextBIcon,
  TextHTwoIcon,
  TextItalicIcon,
} from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { Streamdown } from "streamdown";
import { cn } from "@/shared/lib/cn";
import { Segmented } from "../segmented";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "../toolbar";

type EditorMode = "write" | "preview";

const modes: readonly { value: EditorMode; label: string }[] = [
  { value: "write", label: "Write" },
  { value: "preview", label: "Preview" },
];

interface RichEditorProps {
  /** Accessible label for the writing area. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
  className?: string;
}

/** Rich text editor with formatting toolbar and live formatted preview. */
export function RichEditor({
  label,
  value,
  onChange,
  placeholder = "Start writing...",
  minHeight = "min-h-64",
  className,
}: RichEditorProps) {
  const [mode, setMode] = useState<EditorMode>("write");
  const areaRef = useRef<HTMLTextAreaElement>(null);

  const applyWrap = (before: string, after = before, fallback = "text") => {
    const area = areaRef.current;
    if (!area) {
      onChange(`${value}${before}${fallback}${after}`);
      return;
    }
    const start = area.selectionStart ?? value.length;
    const end = area.selectionEnd ?? value.length;
    const selected = value.slice(start, end) || fallback;
    const next = `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`;
    onChange(next);
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  };

  const applyLinePrefix = (prefix: string) => {
    const area = areaRef.current;
    if (!area) {
      onChange(`${value}\n${prefix}`);
      return;
    }
    const start = area.selectionStart ?? value.length;
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const next = `${value.slice(0, lineStart)}${prefix}${value.slice(lineStart)}`;
    onChange(next);
    requestAnimationFrame(() => {
      area.focus();
      area.setSelectionRange(start + prefix.length, start + prefix.length);
    });
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-md border border-line-control bg-surface shadow-control",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-sunken pe-2">
        <Toolbar label="Text formatting" className="border-b-0 bg-transparent">
          <ToolbarGroup>
            <ToolbarButton
              disabled={mode === "preview"}
              aria-label="Bold"
              onClick={() => applyWrap("**", "**", "bold text")}
            >
              <TextBIcon size={15} aria-hidden />
            </ToolbarButton>
            <ToolbarButton
              disabled={mode === "preview"}
              aria-label="Italic"
              onClick={() => applyWrap("_", "_", "italic text")}
            >
              <TextItalicIcon size={15} aria-hidden />
            </ToolbarButton>
            <ToolbarButton
              disabled={mode === "preview"}
              aria-label="Inline code"
              onClick={() => applyWrap("`", "`", "code")}
            >
              <CodeIcon size={15} aria-hidden />
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup>
            <ToolbarButton
              disabled={mode === "preview"}
              aria-label="Heading"
              onClick={() => applyLinePrefix("## ")}
            >
              <TextHTwoIcon size={15} aria-hidden />
            </ToolbarButton>
            <ToolbarButton
              disabled={mode === "preview"}
              aria-label="Bullet list"
              onClick={() => applyLinePrefix("- ")}
            >
              <ListBulletsIcon size={15} aria-hidden />
            </ToolbarButton>
            <ToolbarButton
              disabled={mode === "preview"}
              aria-label="Quote"
              onClick={() => applyLinePrefix("> ")}
            >
              <QuotesIcon size={15} aria-hidden />
            </ToolbarButton>
          </ToolbarGroup>
        </Toolbar>
        <Segmented
          label="Editor mode"
          value={mode}
          onValueChange={setMode}
          options={modes}
          className="my-1 h-8"
        />
      </div>
      {mode === "write" ? (
        <textarea
          ref={areaRef}
          aria-label={label}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={cn(
            "block w-full resize-y bg-transparent p-4 font-sans text-sm leading-6 text-ink outline-none",
            minHeight,
          )}
        />
      ) : (
        <div
          className={cn(
            "prose-note space-y-3 p-4 text-sm leading-6 text-ink [&_blockquote]:border-s-2 [&_blockquote]:border-line [&_blockquote]:ps-3 [&_blockquote]:text-ink-muted [&_code]:rounded-sm [&_code]:bg-sunken [&_code]:px-1 [&_code]:font-mono [&_code]:text-xs [&_h2]:text-base [&_h2]:font-medium [&_ul]:list-disc [&_ul]:ps-5",
            minHeight,
          )}
        >
          {value.trim() ? (
            <Streamdown>{value}</Streamdown>
          ) : (
            <p className="text-ink-subtle">Nothing written yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
