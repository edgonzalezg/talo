"use client";

import { Button } from "@/shared/ui/button";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { SheetSection } from "@/shared/ui/sheet";
import { BackButton } from "@/shared/ui/split-view";
import { Switch } from "@/shared/ui/switch";
import { permissionGroups } from "../data";
import { useRoles } from "../model/store";
import type { RoleDefinition } from "../model/types";

interface RoleDetailProps {
  role: RoleDefinition;
  /** Whether the person may change roles. */
  editable: boolean;
  onBack: () => void;
  onDelete: () => void;
}

/** One role with a switch for each permission. */
export function RoleDetail({ role, editable, onBack, onDelete }: RoleDetailProps) {
  const togglePermission = useRoles((state) => state.togglePermission);
  const locked = !editable || role.id === "role-owner";

  return (
    <div className="min-w-0 divide-y divide-line">
      <SheetSection>
        <BackButton onClick={onBack}>All roles</BackButton>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl">{role.name}</h2>
            <p className="mt-1 max-w-prose text-sm text-ink-subtle">
              {role.description}
            </p>
          </div>
          {!role.builtIn && editable && (
            <ConfirmDialog
              trigger={<Button>Delete role</Button>}
              title={`Delete ${role.name}?`}
              description="You cannot get this role back."
              confirmLabel="Delete role"
              onConfirm={onDelete}
            />
          )}
        </div>
      </SheetSection>
      {permissionGroups.map((group) => (
        <SheetSection key={group.id} title={group.label}>
          <ul className="divide-y divide-line-faint">
            {group.permissions.map(({ id, label }) => (
              <li
                key={id}
                className="flex items-center justify-between gap-4 py-2.5 text-sm first:pt-0 last:pb-0"
              >
                {label}
                <Switch
                  aria-label={`${label} for ${role.name}`}
                  checked={role.permissions.includes(id)}
                  disabled={locked}
                  onCheckedChange={() => togglePermission(role.id, id)}
                />
              </li>
            ))}
          </ul>
        </SheetSection>
      ))}
    </div>
  );
}
