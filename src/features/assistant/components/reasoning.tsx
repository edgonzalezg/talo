"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import { useId, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { Collapse } from "@/shared/ui/motion";

interface ReasoningProps {
  text: string;
  /** Stays open while the model thinks and closes when it starts to answer. */
  thinking: boolean;
}

/** Summary of how the model reached the answer. */
export function Reasoning({ text, thinking }: ReasoningProps) {
  const [chosen, setChosen] = useState<boolean | null>(null);
  const contentId = useId();
  const open = chosen ?? thinking;

  return (
    <div className="mb-3 text-sm text-ink-subtle">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setChosen(!open)}
        className="inline-flex items-center gap-1.5 rounded-sm hover:text-ink"
      >
        {thinking ? "Thinking" : "How I got here"}
        <CaretDownIcon
          size={12}
          aria-hidden
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      <div id={contentId}>
        <Collapse open={open}>
          <p className="mt-2 border-s-2 border-line ps-4 whitespace-pre-wrap">{text}</p>
        </Collapse>
      </div>
    </div>
  );
}
