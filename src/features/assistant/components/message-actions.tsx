"use client";

import {
  ArrowClockwiseIcon,
  CheckIcon,
  CopyIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { IconButton } from "@/shared/ui/icon-button";

const COPIED_MS = 1600;

interface MessageActionsProps {
  text: string;
  /** Asks again; only the last answer can be replaced. */
  onRetry?: () => void;
}

/** What can be done with an answer: copy it, rate it or ask again. */
export function MessageActions({ text, onRetry }: MessageActionsProps) {
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState<"good" | "bad" | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_MS);
    } catch {
      toast.error("The browser did not allow copying.");
    }
  };

  const rate = (value: "good" | "bad") =>
    setRating(rating === value ? null : value);

  return (
    <div className="-ms-1.5 mt-2 flex animate-appear gap-0.5">
      <IconButton size="icon-sm" label={copied ? "Copied" : "Copy"} onClick={copy}>
        {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
      </IconButton>
      <IconButton
        size="icon-sm"
        label="Good answer"
        aria-pressed={rating === "good"}
        onClick={() => rate("good")}
      >
        <ThumbsUpIcon size={15} weight={rating === "good" ? "fill" : "regular"} />
      </IconButton>
      <IconButton
        size="icon-sm"
        label="Bad answer"
        aria-pressed={rating === "bad"}
        onClick={() => rate("bad")}
      >
        <ThumbsDownIcon size={15} weight={rating === "bad" ? "fill" : "regular"} />
      </IconButton>
      {onRetry && (
        <IconButton size="icon-sm" label="Ask again" onClick={onRetry}>
          <ArrowClockwiseIcon size={15} />
        </IconButton>
      )}
    </div>
  );
}
