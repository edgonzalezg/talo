import { FilesIcon, FolderSimpleIcon } from "@phosphor-icons/react";
import { useId } from "react";
import { cn } from "@/shared/lib/cn";
import { MovingMark } from "@/shared/ui/motion";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { folders, type FolderId, type VaultFile } from "../model/types";

export type FolderFilter = FolderId | "all";

interface FolderListProps {
  files: readonly VaultFile[];
  selected: FolderFilter;
  onSelect: (folder: FolderFilter) => void;
}

const entries = [{ value: "all", label: "All files" }, ...folders] as const;

/** Folders with the number of files in each one. */
export function FolderList({ files, selected, onSelect }: FolderListProps) {
  const markGroup = useId();

  return (
    <ScrollArea>
    <ul
      aria-label="Folders"
      className="flex min-w-max gap-1 p-3 lg:min-w-0 lg:flex-col"
    >
      {entries.map(({ value, label }) => (
        <li key={value} className="relative shrink-0">
          {value === selected && (
            <MovingMark group={markGroup} className="rounded-md bg-hover" />
          )}
          <button
            type="button"
            aria-current={value === selected || undefined}
            onClick={() => onSelect(value)}
            className={cn(
              "relative flex h-9 w-full items-center justify-between gap-4 rounded-md px-2 text-sm whitespace-nowrap text-ink-muted transition-colors duration-150 hover:text-ink",
              value === selected && "font-medium text-ink",
            )}
          >
            <span className="flex items-center gap-2.5">
              {value === "all" ? (
                <FilesIcon size={18} aria-hidden />
              ) : (
                <FolderSimpleIcon
                  size={18}
                  aria-hidden
                  weight={value === selected ? "fill" : "regular"}
                />
              )}
              {label}
            </span>
            <span className="font-normal text-ink-subtle tabular-nums">
              {value === "all"
                ? files.length
                : files.filter((file) => file.folder === value).length}
            </span>
          </button>
        </li>
      ))}
    </ul>
    </ScrollArea>
  );
}
