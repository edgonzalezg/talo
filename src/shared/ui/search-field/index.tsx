"use client";

import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/shared/lib/cn";
import { Input } from "../field";

interface SearchFieldProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

/** Filters a list as you type; the clear button appears with the first letter. */
export function SearchField({
  label,
  value,
  onValueChange,
  className,
}: SearchFieldProps) {
  return (
    <div className={cn("relative", className)}>
      <MagnifyingGlassIcon
        size={16}
        aria-hidden
        className="pointer-events-none absolute inset-y-0 start-2.5 my-auto text-ink-subtle"
      />
      <Input
        role="searchbox"
        aria-label={label}
        placeholder={label}
        autoComplete="off"
        value={value}
        onValueChange={onValueChange}
        onKeyDown={(event) => event.key === "Escape" && onValueChange("")}
        className="px-8"
      />
      <AnimatePresence>
        {value && (
          <motion.button
            type="button"
            aria-label="Clear search"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => onValueChange("")}
            className="absolute inset-y-0 end-1.5 my-auto flex size-6 items-center justify-center rounded-sm text-ink-subtle hover:bg-hover hover:text-ink"
          >
            <XIcon size={12} weight="bold" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
