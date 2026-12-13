"use client";

import { usePathname } from "next/navigation";
import { useId } from "react";
import { cn } from "@/shared/lib/cn";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import { pathInWorkspace } from "@/shared/tenancy/tenants";
import { MovingMark } from "@/shared/ui/motion";
import { ScrollArea } from "@/shared/ui/scroll-area";

const pages = [
  { href: "/settings", label: "Appearance" },
  { href: "/settings/profile", label: "Profile" },
  { href: "/settings/security", label: "Security" },
  { href: "/settings/notifications", label: "Notifications" },
  { href: "/settings/keys", label: "API keys" },
] as const;

/** Links between the settings pages, each with its own address. */
export function SettingsNav() {
  const pathname = pathInWorkspace(usePathname());
  const markGroup = useId();

  return (
    <nav aria-label="Settings" className="border-b border-line">
      <ScrollArea axis="x">
        <ul className="flex min-w-max gap-6 px-5 lg:px-8">
          {pages.map(({ href, label }) => {
            const current = href === pathname;
            return (
              <li key={href} className="relative">
                <WorkspaceLink
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex h-12 items-center text-sm font-medium -outline-offset-2 transition-colors duration-150",
                    current ? "text-ink" : "text-ink-subtle hover:text-ink",
                  )}
                >
                  {label}
                </WorkspaceLink>
                {current && (
                  <MovingMark
                    group={markGroup}
                    className="top-auto h-0.5 bg-accent-mark"
                  />
                )}
              </li>
            );
          })}
        </ul>
      </ScrollArea>
    </nav>
  );
}
