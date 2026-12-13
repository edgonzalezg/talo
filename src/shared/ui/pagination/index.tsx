"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { cn } from "@/shared/lib/cn";
import { Button } from "../button";

interface PaginationProps {
  /** One-based current page index. */
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Optional summary text such as `Showing 1–10 of 24`. */
  summary?: string;
  className?: string;
}

/** Builds a compact sequence of page numbers and ellipsis markers. */
export function getPageRange(page: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  if (start > 2) pages.push("ellipsis");
  for (let current = start; current <= end; current += 1) pages.push(current);
  if (end < totalPages - 1) pages.push("ellipsis");
  pages.push(totalPages);
  return pages;
}

/** Page switcher with previous/next buttons; hidden while everything fits in one page. */
export function Pagination({
  page,
  totalPages,
  onPageChange,
  summary,
  className,
}: PaginationProps) {
  const safeTotal = Math.max(1, totalPages);
  const current = Math.min(Math.max(1, page), safeTotal);
  const items = getPageRange(current, safeTotal);
  if (safeTotal === 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3 text-sm",
        className,
      )}
    >
      <p className="text-ink-subtle tabular-nums">
        {summary ?? `Page ${current} of ${safeTotal}`}
      </p>
      <div className="flex items-center gap-1">
        <Button
          size="sm"
          variant="outline"
          disabled={current <= 1}
          onClick={() => onPageChange(current - 1)}
          aria-label="Previous page"
        >
          <CaretLeftIcon size={14} aria-hidden />
          <span className="max-sm:sr-only">Previous</span>
        </Button>
        {items.map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              aria-hidden
              className="px-2 text-ink-subtle"
            >
              &hellip;
            </span>
          ) : (
            <Button
              key={item}
              size="sm"
              variant={item === current ? "outline" : "ghost"}
              aria-current={item === current ? "page" : undefined}
              onClick={() => onPageChange(item)}
              className="min-w-8 tabular-nums"
            >
              {item}
            </Button>
          ),
        )}
        <Button
          size="sm"
          variant="outline"
          disabled={current >= safeTotal}
          onClick={() => onPageChange(current + 1)}
          aria-label="Next page"
        >
          <span className="max-sm:sr-only">Next</span>
          <CaretRightIcon size={14} aria-hidden />
        </Button>
      </div>
    </nav>
  );
}
