"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useId } from "react";
import type { AppManifest } from "@/shared/lib/app-manifest";
import { cn } from "@/shared/lib/cn";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import { pathInWorkspace } from "@/shared/tenancy/tenants";
import { MovingMark } from "@/shared/ui/motion";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Tooltip } from "@/shared/ui/tooltip";
import { isCurrent, navigation, pinnedApps } from "../navigation";

interface NavItemProps {
  app: AppManifest;
  current: boolean;
  collapsed: boolean;
  markGroup: string;
  onNavigate?: () => void;
}

/** Sidebar link; its text fades out when the sidebar is a rail. */
function NavItem({
  app,
  current,
  collapsed,
  markGroup,
  onNavigate,
}: NavItemProps) {
  const { icon: Icon, title, href } = app;

  return (
    <li className="relative">
      {current && (
        <MovingMark
          group={markGroup}
          className="rounded-md bg-hover before:absolute before:-start-3 before:top-1/2 before:h-5 before:w-1 before:-translate-y-1/2 before:rounded-e-sm before:bg-accent-mark"
        />
      )}
      <Tooltip label={title} side="right" disabled={!collapsed}>
        <WorkspaceLink
          href={href}
          onClick={onNavigate}
          aria-label={title}
          aria-current={current ? "page" : undefined}
          className={cn(
            "group relative flex h-9 items-center gap-3 overflow-hidden rounded-md px-3 text-sm font-medium transition-colors duration-150",
            current ? "text-ink" : "text-ink-subtle hover:text-ink",
          )}
        >
          <Icon
            size={18}
            aria-hidden
            weight={current ? "fill" : "regular"}
            className={cn(
              "shrink-0 transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-95",
              current && "text-accent-mark",
            )}
          />
          <span className="whitespace-nowrap transition-[opacity,translate] duration-200 ease-out group-hover:translate-x-0.5 rail:opacity-0">
            {title}
          </span>
        </WorkspaceLink>
      </Tooltip>
    </li>
  );
}

interface NavListProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

/** Every app by section, with settings held at the bottom. */
export function NavList({ collapsed = false, onNavigate }: NavListProps) {
  const pathname = pathInWorkspace(usePathname());
  const markGroup = useId();

  const renderApp = (app: AppManifest) => (
    <NavItem
      key={app.id}
      app={app}
      current={isCurrent(app.href, pathname)}
      collapsed={collapsed}
      markGroup={markGroup}
      onNavigate={onNavigate}
    />
  );

  return (
    <motion.nav layoutRoot aria-label="Main" className="min-h-0 flex-1">
      <ScrollArea axis="y" className="flex h-full flex-col gap-5 p-3">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="mb-1 px-3 text-xs whitespace-nowrap text-ink-subtle transition-opacity duration-150 rail:opacity-0">
              {section.title}
            </p>
            <ul className="flex flex-col gap-0.5">
              {section.apps.map(renderApp)}
            </ul>
          </div>
        ))}
        <ul className="mt-auto flex flex-col gap-0.5">
          {pinnedApps.map(renderApp)}
        </ul>
      </ScrollArea>
    </motion.nav>
  );
}
