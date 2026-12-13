"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { toggleScheme } from "@/shared/theme/reveal-scheme";
import { IconButton } from "@/shared/ui/icon-button";

const iconStyles =
  "col-start-1 row-start-1 transition-[rotate,scale,opacity] duration-300 ease-out";

/** Flips between light and dark; Settings also offers the system option. */
export function SchemeToggle({ className }: { className?: string }) {
  return (
    <IconButton
      label="Switch light and dark"
      className={className}
      onClick={(event) => toggleScheme(event.currentTarget)}
    >
      <span className="grid place-items-center">
        <SunIcon
          size={20}
          className={`${iconStyles} dark:scale-50 dark:rotate-90 dark:opacity-0`}
        />
        <MoonIcon
          size={20}
          className={`${iconStyles} scale-50 -rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`}
        />
      </span>
    </IconButton>
  );
}
