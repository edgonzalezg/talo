"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Suggestion } from "../model/suggest";

interface SuggestionListProps {
  items: readonly Suggestion[];
  onPick: (text: string) => void;
}

/** Questions that complete what is being typed, over the message box. */
export function SuggestionList({ items, onPick }: SuggestionListProps) {
  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.ul
          aria-label="Suggested questions"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.16 }}
          className="absolute inset-x-0 bottom-full z-10 mb-2 rounded-lg border border-line bg-raised p-1 shadow-raised"
        >
          {items.map(({ text, start, end }) => (
            <li key={text}>
              <button
                type="button"
                onClick={() => onPick(text)}
                className="w-full rounded-sm px-2 py-1.5 text-start text-sm text-ink-subtle hover:bg-hover focus-visible:bg-hover"
              >
                {text.slice(0, start)}
                <span className="font-medium text-ink">{text.slice(start, end)}</span>
                {text.slice(end)}
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </AnimatePresence>
  );
}
