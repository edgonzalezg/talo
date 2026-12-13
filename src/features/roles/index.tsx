"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Banner } from "@/shared/ui/banner";
import { Button } from "@/shared/ui/button";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input, Textarea } from "@/shared/ui/field";
import { PickList } from "@/shared/ui/pick-list";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { BackButton, SplitView } from "@/shared/ui/split-view";
import { Status } from "@/shared/ui/status";
import { Switch } from "@/shared/ui/switch";
import { Tree, type TreeNode } from "@/shared/ui/tree";
import { allPermissionIds, permissionGroups } from "./data";
import { useRoles } from "./model/store";

const roleSchema = z.object({
  name: z.string().trim().min(2, "Enter a role name"),
  description: z.string().trim().min(6, "Explain what this role can do"),
});

type RoleValues = z.infer<typeof roleSchema>;

/** Workspace roles and module-level permission tree. */
export function Roles() {
  const tenant = useTenant();
  const manager = canManage(tenant.role);
  const { roles, togglePermission, addRole, deleteRole } = useRoles();
  const [selectedId, setSelectedId] = useState(roles[0]?.id ?? "role-owner");
  const [showDetail, setShowDetail] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [groupFilter, setGroupFilter] = useState<string>("all");

  const active = roles.find((role) => role.id === selectedId) ?? roles[0];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RoleValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: { name: "", description: "" },
  });

  const submit = handleSubmit((values) => {
    const id = `role-${crypto.randomUUID()}`;
    addRole({
      id,
      name: values.name,
      description: values.description,
      members: 0,
      builtIn: false,
      permissions: ["work.read"],
    });
    setSelectedId(id);
    setShowDetail(true);
    setDrawerOpen(false);
    reset();
    toast(`Created role "${values.name}"`);
  });

  const treeNodes: TreeNode[] = [
    {
      id: "all",
      label: "All modules",
      meta: `${allPermissionIds.length}`,
      children: permissionGroups.map((group) => ({
        id: group.id,
        label: group.label,
        meta: `${group.permissions.length}`,
      })),
    },
  ];

  const visibleGroups =
    groupFilter === "all"
      ? permissionGroups
      : permissionGroups.filter((group) => group.id === groupFilter);

  return (
    <Sheet>
      <SheetBar
        title="Workspace roles"
        meta={`${roles.length} roles · your role is ${tenant.role}`}
      >
        <Button
          variant="primary"
          disabled={!manager}
          onClick={() => setDrawerOpen(true)}
        >
          <PlusIcon size={15} aria-hidden />
          New role
        </Button>
      </SheetBar>
      {!manager && (
        <Banner
          tone="warning"
          title="You can view roles, not edit them"
          description="Only owners and admins can change workspace permissions."
        />
      )}
      <SplitView
        showDetail={showDetail}
        list={
          <div className="flex flex-col">
            <PickList
              label="Roles"
              items={roles}
              selectedId={active.id}
              onSelect={(id) => {
                setSelectedId(id);
                setShowDetail(true);
              }}
              renderItem={(role) => (
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-ink">{role.name}</span>
                    <span className="text-xs tabular-nums text-ink-subtle">
                      {role.permissions.length}/{allPermissionIds.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-subtle">
                    <span>{role.builtIn ? "Built-in" : "Custom"}</span>
                    <span>
                      {role.members} {role.members === 1 ? "member" : "members"}
                    </span>
                  </div>
                </div>
              )}
            />
            <div className="border-t border-line py-2">
              <p className="px-5 py-2 text-xs font-medium text-ink-subtle">
                Filter permission modules
              </p>
              <Tree
                label="Permission modules"
                nodes={treeNodes}
                selectedId={groupFilter}
                onSelect={setGroupFilter}
                defaultExpanded={["all"]}
              />
            </div>
          </div>
        }
        detail={
          <div className="flex min-w-0 flex-col">
            <SheetSection className="border-b border-line">
              <BackButton onClick={() => setShowDetail(false)}>
                All roles
              </BackButton>
              <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <Status
                    tone={active.builtIn ? "neutral" : "accent"}
                    className="text-xs"
                  >
                    {active.builtIn ? "Built-in role" : "Custom role"} ·{" "}
                    {active.members} assigned
                  </Status>
                  <h2 className="text-xl">{active.name}</h2>
                  <p className="max-w-xl text-sm text-ink-subtle">
                    {active.description}
                  </p>
                </div>
                {!active.builtIn && manager && (
                  <ConfirmDialog
                    trigger={
                      <Button variant="outline" size="sm">
                        <TrashIcon size={14} aria-hidden />
                        Delete role
                      </Button>
                    }
                    title={`Delete "${active.name}"?`}
                    description="This custom role cannot be recovered once deleted."
                    confirmLabel="Delete role"
                    onConfirm={() => {
                      deleteRole(active.id);
                      setSelectedId(roles[0]?.id ?? "role-owner");
                      setShowDetail(false);
                      toast(`Deleted role "${active.name}"`);
                    }}
                  />
                )}
              </div>
            </SheetSection>
            {visibleGroups.map((group) => (
              <SheetSection
                key={group.id}
                title={group.label}
                className="border-b border-line last:border-b-0"
              >
                <ul className="divide-y divide-line-faint">
                  {group.permissions.map((perm) => {
                    const granted = active.permissions.includes(perm.id);
                    const locked = !manager || active.id === "role-owner";
                    return (
                      <li
                        key={perm.id}
                        className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink">
                            {perm.label}
                          </p>
                          <p className="text-xs text-ink-subtle">
                            {perm.detail}
                          </p>
                        </div>
                        <Switch
                          aria-label={`${perm.label} for ${active.name}`}
                          checked={granted}
                          disabled={locked}
                          onCheckedChange={() =>
                            togglePermission(active.id, perm.id)
                          }
                        />
                      </li>
                    );
                  })}
                </ul>
              </SheetSection>
            ))}
          </div>
        }
      />
      <Drawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Create custom role"
      >
        <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
          <Field label="Role name" required error={errors.name?.message}>
            <Input {...register("name")} placeholder="Finance Auditor" />
          </Field>
          <Field label="Description" required error={errors.description?.message}>
            <Textarea
              {...register("description")}
              placeholder="Read-only access to invoices, expenses and exports."
            />
          </Field>
          <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create role
            </Button>
          </div>
        </form>
      </Drawer>
    </Sheet>
  );
}
