import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialRoles } from "../data";
import type { RoleDefinition } from "./types";

interface RolesState {
  roles: readonly RoleDefinition[];
  /** Toggles a permission on a role (owner stays locked with full access). */
  togglePermission: (roleId: string, permissionId: string) => void;
  /** Adds a custom workspace role. */
  addRole: (role: RoleDefinition) => void;
  /** Permanently deletes a custom role. */
  deleteRole: (roleId: string) => void;
}

/** Workspace-scoped store for role definitions and permission matrices. */
export const useRoles = createTenantStore<RolesState>((tenantId) => (set) => ({
  roles: initialRoles[tenantId],
  togglePermission: (roleId, permissionId) =>
    set(({ roles }) => ({
      roles: roles.map((role) => {
        if (role.id !== roleId || role.id === "role-owner") return role;
        const exists = role.permissions.includes(permissionId);
        return {
          ...role,
          permissions: exists
            ? role.permissions.filter((id) => id !== permissionId)
            : [...role.permissions, permissionId],
        };
      }),
    })),
  addRole: (role) => set(({ roles }) => ({ roles: [...roles, role] })),
  deleteRole: (roleId) =>
    set(({ roles }) => ({
      roles: roles.filter((role) => role.id !== roleId || role.builtIn),
    })),
}));
