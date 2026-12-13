"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Button } from "@/shared/ui/button";
import { PickList } from "@/shared/ui/pick-list";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { SplitView } from "@/shared/ui/split-view";
import { RoleDetail } from "./components/role-detail";
import { RoleDrawer } from "./components/role-drawer";
import { useRoles } from "./model/store";

/** Roles of the workspace and what each one may do. */
export function Roles() {
  const manager = canManage(useTenant().role);
  const { roles, addRole, deleteRole } = useRoles();
  const [selectedId, setSelectedId] = useState(roles[0].id);
  const [showDetail, setShowDetail] = useState(false);
  const [adding, setAdding] = useState(false);
  const active = roles.find(({ id }) => id === selectedId) ?? roles[0];

  const open = (id: string) => {
    setSelectedId(id);
    setShowDetail(true);
  };

  return (
    <Sheet>
      <SheetBar
        title={`${roles.length} roles`}
        meta={manager ? undefined : "Only owners and admins can change them."}
      >
        {manager && (
          <Button variant="primary" onClick={() => setAdding(true)}>
            <PlusIcon size={16} aria-hidden />
            New role
          </Button>
        )}
      </SheetBar>
      <SplitView
        showDetail={showDetail}
        list={
          <PickList
            label="Roles"
            items={roles}
            selectedId={active.id}
            onSelect={open}
            renderItem={({ name, members }) => (
              <span className="flex items-baseline justify-between gap-2">
                <span className="font-medium text-ink">{name}</span>
                <span className="text-xs text-ink-subtle">
                  {members} {members === 1 ? "member" : "members"}
                </span>
              </span>
            )}
          />
        }
        detail={
          <RoleDetail
            role={active}
            editable={manager}
            onBack={() => setShowDetail(false)}
            onDelete={() => {
              deleteRole(active.id);
              setShowDetail(false);
              toast(`Deleted ${active.name}`);
            }}
          />
        }
      />
      <RoleDrawer
        open={adding}
        onOpenChange={setAdding}
        onSave={(role) => {
          addRole(role);
          open(role.id);
          toast(`Created ${role.name}`);
        }}
      />
    </Sheet>
  );
}
