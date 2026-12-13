"use client";

import { ListIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Drawer } from "@/shared/ui/drawer";
import { IconButton } from "@/shared/ui/icon-button";
import { NavList } from "../nav-list";
import { UserCard } from "../user-card";
import { WorkspaceSwitcher } from "../workspace-switcher";

/** Opens the navigation in a drawer on screens without the sidebar. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IconButton
        label="Open menu"
        className="lg:hidden"
        onClick={() => setOpen(true)}
      >
        <ListIcon size={20} />
      </IconButton>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title="Menu"
        side="left"
        hideHeader
        className="max-w-72"
      >
        <WorkspaceSwitcher />
        <NavList onNavigate={() => setOpen(false)} />
        <UserCard />
      </Drawer>
    </>
  );
}
