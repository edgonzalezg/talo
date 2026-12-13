"use client";

import { BellIcon } from "@phosphor-icons/react";
import { formatDistance, parseISO } from "date-fns";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { sampleNow } from "@/shared/lib/clock";
import { cn } from "@/shared/lib/cn";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { Popover } from "@/shared/ui/popover";
import { type Notification, useNotifications } from "./store";

interface NoticeProps {
  notice: Notification;
  onOpen: () => void;
}

/** One notice; opening it goes to the app it is about. */
function Notice({ notice, onOpen }: NoticeProps) {
  return (
    <li className="border-t border-line-faint">
      <WorkspaceLink
        href={notice.href}
        onClick={onOpen}
        className="grid grid-cols-[0.5rem_1fr] gap-x-3 px-4 py-3 text-sm -outline-offset-2 transition-colors duration-150 hover:bg-hover"
      >
        <span
          aria-hidden
          className={cn(
            "mt-1.5 size-2 bg-accent-mark transition-[scale] duration-200 ease-out",
            notice.read && "scale-0",
          )}
        />
        <span className="min-w-0">
          <span className={cn("block", !notice.read && "font-medium")}>
            {notice.title}
            {!notice.read && <span className="sr-only">, unread</span>}
          </span>
          <span className="block truncate text-ink-subtle">{notice.detail}</span>
          <span className="block text-xs text-ink-subtle">
            {formatDistance(parseISO(notice.at), sampleNow(), { addSuffix: true })}
          </span>
        </span>
      </WorkspaceLink>
    </li>
  );
}

/** Bell of the navbar; a dot shows that something is unread. */
export function Notifications() {
  const [open, setOpen] = useState(false);
  const { items, markRead, markAllRead } = useNotifications();
  const unread = items.filter((item) => !item.read).length;

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      label="Notifications"
      className="w-88"
      trigger={
        <Button
          variant="ghost"
          size="icon"
          aria-label={
            unread > 0 ? `Notifications, ${unread} unread` : "Notifications"
          }
          className="group relative data-popup-open:bg-hover"
        >
          <BellIcon
            size={20}
            className="origin-top group-hover:animate-ring"
          />
          <AnimatePresence>
            {unread > 0 && (
              <motion.span
                aria-hidden
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute end-1.5 top-1.5 size-2.5 rounded-avatar border-2 border-surface bg-danger"
              />
            )}
          </AnimatePresence>
        </Button>
      }
    >
      <header className="flex h-12 items-center justify-between gap-4 ps-4 pe-2">
        <h2 className="text-sm">Notifications</h2>
        <Button
          size="sm"
          variant="ghost"
          disabled={unread === 0}
          onClick={markAllRead}
        >
          Mark all read
        </Button>
      </header>
      <ul>
        {items.map((notice) => (
          <Notice
            key={notice.id}
            notice={notice}
            onOpen={() => {
              markRead(notice.id);
              setOpen(false);
            }}
          />
        ))}
      </ul>
    </Popover>
  );
}
