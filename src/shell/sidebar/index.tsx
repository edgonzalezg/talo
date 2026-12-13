"use client";

import { CaretLeftIcon } from "@phosphor-icons/react";
import { usePreferences } from "@/shared/theme/preferences";
import { NavList } from "../nav-list";
import { UserCard } from "../user-card";
import { WorkspaceSwitcher } from "../workspace-switcher";

/** Floating desktop sidebar; the button on its edge folds it to a rail. */
export function Sidebar() {
  const collapsed = usePreferences((state) => state.sidebar === "collapsed");
  const toggleSidebar = usePreferences((state) => state.toggleSidebar);

  return (
    <aside className="app-rail panel sticky top-inset z-40 hidden h-[calc(100dvh-2*var(--ds-spacing-inset))] w-64 shrink-0 flex-col transition-[width] duration-300 ease-drawer lg:flex rail:w-17">
      <WorkspaceSwitcher />
      <div className="mx-4 border-t border-line" />
      <NavList collapsed={collapsed} />
      <div className="mx-4 border-t border-line" />
      <UserCard />
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
        className="press absolute -end-3 top-6 flex size-6 items-center justify-center rounded-avatar border border-line-control bg-surface text-ink-subtle shadow-control hover:text-ink"
      >
        <CaretLeftIcon
          size={12}
          weight="bold"
          className="transition-transform duration-300 ease-drawer rail:rotate-180"
        />
      </button>
    </aside>
  );
}
