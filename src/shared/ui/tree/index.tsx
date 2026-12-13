"use client";

import { CaretRightIcon } from "@phosphor-icons/react";
import { type KeyboardEvent, type ReactNode, useMemo, useState } from "react";
import { cn } from "@/shared/lib/cn";

export interface TreeNode {
  id: string;
  label: ReactNode;
  meta?: ReactNode;
  children?: readonly TreeNode[];
}

interface TreeProps {
  /** Accessible label for the tree widget. */
  label: string;
  nodes: readonly TreeNode[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  defaultExpanded?: readonly string[];
  className?: string;
}

interface FlatNode {
  node: TreeNode;
  depth: number;
  hasChildren: boolean;
  parentId: string | null;
}

/** Flattens visible nodes in visual order for keyboard navigation. */
function flattenVisible(
  nodes: readonly TreeNode[],
  expanded: ReadonlySet<string>,
  depth = 0,
  parentId: string | null = null,
): FlatNode[] {
  const result: FlatNode[] = [];
  for (const node of nodes) {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    result.push({ node, depth, hasChildren, parentId });
    if (hasChildren && expanded.has(node.id) && node.children) {
      result.push(...flattenVisible(node.children, expanded, depth + 1, node.id));
    }
  }
  return result;
}

/** Expandable hierarchy with keyboard arrow navigation and selection. */
export function Tree({
  label,
  nodes,
  selectedId,
  onSelect,
  defaultExpanded = [],
  className,
}: TreeProps) {
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(
    () => new Set(defaultExpanded),
  );
  const visible = useMemo(
    () => flattenVisible(nodes, expanded),
    [nodes, expanded],
  );
  const [focusedId, setFocusedId] = useState<string>(
    selectedId ?? visible[0]?.node.id ?? "",
  );

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, index: number) => {
    const current = visible[index];
    if (!current) return;

    const focusAt = (targetIndex: number) => {
      const target = visible[targetIndex];
      if (!target) return;
      setFocusedId(target.node.id);
      const list = event.currentTarget.closest('[role="tree"]');
      const el = list?.querySelector<HTMLElement>(
        `[data-tree-id="${CSS.escape(target.node.id)}"]`,
      );
      el?.focus();
    };

    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusAt(Math.min(visible.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusAt(Math.max(0, index - 1));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      if (current.hasChildren && !expanded.has(current.node.id)) {
        toggle(current.node.id);
      } else if (current.hasChildren) {
        focusAt(Math.min(visible.length - 1, index + 1));
      }
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (current.hasChildren && expanded.has(current.node.id)) {
        toggle(current.node.id);
      } else if (current.parentId) {
        const parentIndex = visible.findIndex(
          (item) => item.node.id === current.parentId,
        );
        if (parentIndex >= 0) focusAt(parentIndex);
      }
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect?.(current.node.id);
      if (current.hasChildren && !onSelect) toggle(current.node.id);
    }
  };

  const activeFocus = visible.some((item) => item.node.id === focusedId)
    ? focusedId
    : visible[0]?.node.id;

  return (
    <div
      role="tree"
      aria-label={label}
      className={cn("divide-y divide-line-faint text-sm", className)}
    >
      {visible.map(({ node, depth, hasChildren }, index) => {
        const isExpanded = expanded.has(node.id);
        const isSelected = selectedId === node.id;

        return (
          <div
            key={node.id}
            role="treeitem"
            aria-level={depth + 1}
            aria-expanded={hasChildren ? isExpanded : undefined}
            aria-selected={isSelected}
            tabIndex={node.id === activeFocus ? 0 : -1}
            data-tree-id={node.id}
            onFocus={() => setFocusedId(node.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onClick={() => {
              setFocusedId(node.id);
              if (hasChildren) toggle(node.id);
              onSelect?.(node.id);
            }}
            style={{ paddingInlineStart: `${depth * 18 + 12}px` }}
            className={cn(
              "flex cursor-pointer items-center justify-between gap-2 pe-3 py-2 transition-colors select-none hover:bg-hover",
              isSelected && "bg-accent-soft font-medium text-ink",
            )}
          >
            <span className="flex min-w-0 items-center gap-1.5">
              {hasChildren ? (
                <CaretRightIcon
                  size={13}
                  aria-hidden
                  className={cn(
                    "shrink-0 text-ink-subtle transition-transform duration-150",
                    isExpanded && "rotate-90",
                  )}
                />
              ) : (
                <span aria-hidden className="inline-block size-3 shrink-0" />
              )}
              <span className="truncate">{node.label}</span>
            </span>
            {node.meta && (
              <span className="shrink-0 text-xs text-ink-subtle">
                {node.meta}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
