"use client";

import { CaretUpDownIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { currentPerson } from "@/shared/lib/people";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import { toggleScheme } from "@/shared/theme/reveal-scheme";
import { Avatar } from "@/shared/ui/avatar";
import {
  Menu,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
} from "@/shared/ui/menu";

/** Signed-in person at the bottom of the sidebar, with a menu of shortcuts. */
export function UserCard() {
  return (
    <div className="shrink-0 p-1.5">
      <Menu
        side="top"
        align="start"
        trigger={
          <button
            type="button"
            aria-label={`Account of ${currentPerson.name}`}
            className="press group flex h-14 w-full items-center gap-3 overflow-hidden rounded-md px-1.5 text-start hover:bg-hover data-popup-open:bg-hover"
          >
            <Avatar name={currentPerson.name} size="lg" decorative />
            <span className="min-w-0 flex-1 transition-opacity duration-150 rail:opacity-0">
              <span className="block truncate text-sm font-medium">
                {currentPerson.name}
              </span>
              <span className="block truncate text-xs text-ink-subtle">
                {currentPerson.email}
              </span>
            </span>
            <CaretUpDownIcon
              size={16}
              aria-hidden
              className="shrink-0 text-ink-subtle transition-opacity duration-150 rail:opacity-0"
            />
          </button>
        }
      >
        <MenuLinkItem render={<WorkspaceLink href="/settings/profile" />}>
          Profile
        </MenuLinkItem>
        <MenuLinkItem render={<WorkspaceLink href="/settings/security" />}>
          Security
        </MenuLinkItem>
        <MenuLinkItem render={<WorkspaceLink href="/settings" />}>
          Appearance
        </MenuLinkItem>
        <MenuLinkItem render={<WorkspaceLink href="/teams" />}>
          People
        </MenuLinkItem>
        <MenuLinkItem render={<WorkspaceLink href="/billing" />}>
          Plan and usage
        </MenuLinkItem>
        <MenuSeparator />
        <MenuItem onClick={(event) => toggleScheme(event.currentTarget)}>
          Switch light and dark
        </MenuItem>
        <MenuSeparator />
        <MenuLinkItem render={<Link href="/sign-in" />}>Sign out</MenuLinkItem>
      </Menu>
    </div>
  );
}
