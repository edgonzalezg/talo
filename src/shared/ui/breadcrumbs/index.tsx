"use client";

import { CaretRightIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";

export interface BreadcrumbItem {
  label: ReactNode;
  /** Workspace-relative path; renders a `WorkspaceLink` when set. */
  href?: string;
  /** Click handler for in-page navigation, such as closing a detail view. */
  onClick?: () => void;
}

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  className?: string;
}

/** Trail showing where the current view sits inside a section. */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex min-w-0 items-center text-sm", className)}
    >
      <ol className="flex min-w-0 flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex min-w-0 items-center gap-1.5">
              {index > 0 && (
                <CaretRightIcon
                  size={12}
                  aria-hidden
                  className="shrink-0 text-ink-subtle"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className="truncate font-medium text-ink"
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <WorkspaceLink
                  href={item.href}
                  className="truncate text-ink-subtle transition-colors hover:text-ink"
                >
                  {item.label}
                </WorkspaceLink>
              ) : item.onClick ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="truncate text-ink-subtle transition-colors hover:text-ink"
                >
                  {item.label}
                </button>
              ) : (
                <span className="truncate text-ink-subtle">{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
