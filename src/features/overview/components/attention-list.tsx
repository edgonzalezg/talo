"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import type { AttentionItem } from "../data";

/** Things that will not move without the reader. */
export function AttentionList({ items }: { items: readonly AttentionItem[] }) {
  return (
    <ul className="stagger grid md:auto-cols-fr md:grid-flow-col md:divide-x md:divide-line">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex flex-col gap-0.5 border-line p-5 text-sm max-md:border-t max-md:first:border-t-0"
        >
          <p className="font-medium">{item.title}</p>
          <p className="text-ink-subtle">{item.detail}</p>
          <WorkspaceLink
            href={item.href}
            className="group mt-2 inline-flex items-center gap-1.5 self-start font-medium text-accent-ink underline decoration-accent-line underline-offset-4 transition-colors duration-150 hover:decoration-current"
          >
            {item.action}
            <ArrowRightIcon
              size={14}
              aria-hidden
              className="transition-transform duration-200 ease-out group-hover:translate-x-1"
            />
          </WorkspaceLink>
        </li>
      ))}
    </ul>
  );
}
