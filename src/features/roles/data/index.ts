import type { TenantId } from "@/shared/tenancy/tenants";
import type { PermissionGroup, RoleDefinition } from "../model/types";

export const permissionGroups: readonly PermissionGroup[] = [
  {
    id: "work",
    label: "Work",
    permissions: [
      { id: "work.read", label: "View board, schedule and goals", detail: "Read-only access to daily work views." },
      { id: "work.write", label: "Edit cards, notes and timesheets", detail: "Create, move and archive items." },
      { id: "work.approve", label: "Approve timesheets and goals", detail: "Lock submitted hours for payroll." },
    ],
  },
  {
    id: "money",
    label: "Money & Store",
    permissions: [
      { id: "money.read", label: "View billing, invoices and store", detail: "Inspect revenue, charges and orders." },
      { id: "money.manage", label: "Change plan and issue refunds", detail: "Modify subscriptions, payouts and order refunds." },
    ],
  },
  {
    id: "workspace",
    label: "Workspace & Admin",
    permissions: [
      { id: "admin.members", label: "Invite and remove members", detail: "Manage seats and team membership." },
      { id: "admin.roles", label: "Edit roles and permissions", detail: "Change access rules across modules." },
      { id: "admin.integrations", label: "Manage integrations and API keys", detail: "Connect tools and rotate keys." },
    ],
  },
];

export const allPermissionIds = permissionGroups.flatMap((group) =>
  group.permissions.map((perm) => perm.id),
);

const baseRoles: readonly RoleDefinition[] = [
  {
    id: "role-owner",
    name: "Owner",
    description: "Full administrative access across billing, members and security.",
    members: 1,
    builtIn: true,
    permissions: allPermissionIds,
  },
  {
    id: "role-admin",
    name: "Admin",
    description: "Manages day-to-day operations, teams and integrations.",
    members: 2,
    builtIn: true,
    permissions: allPermissionIds.filter((id) => id !== "money.manage"),
  },
  {
    id: "role-member",
    name: "Member",
    description: "Creates and edits work across shared apps without admin controls.",
    members: 4,
    builtIn: true,
    permissions: ["work.read", "work.write", "money.read"],
  },
  {
    id: "role-guest",
    name: "Guest",
    description: "Read-only collaborator invited for reviews and audits.",
    members: 1,
    builtIn: true,
    permissions: ["work.read"],
  },
];

/** Initial role matrices per workspace. */
export const initialRoles: Record<TenantId, readonly RoleDefinition[]> = {
  northfold: baseRoles,
  "harbour-pine": baseRoles.map((role) =>
    role.id === "role-member" ? { ...role, members: 2 } : role,
  ),
  lumen: baseRoles.map((role) =>
    role.id === "role-member" ? { ...role, members: 1 } : role,
  ),
};
