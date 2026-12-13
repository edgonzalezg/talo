import type { ThemeId } from "@/shared/theme/generated/registry";

export type PlanId = "starter" | "team" | "company";
export type WorkspaceRole = "owner" | "admin" | "member" | "guest";

/** Company that uses the product; everything in the app belongs to one. */
export interface Tenant {
  /** First segment of every address, such as `/northfold/board`. */
  id: string;
  name: string;
  plan: PlanId;
  /** Design the workspace opens with until the person picks another. */
  theme: ThemeId;
  /** What the signed-in person may do here. */
  role: WorkspaceRole;
  billingEmail: string;
  /** Start of every invoice number. */
  invoicePrefix: string;
}

export const tenants = [
  {
    id: "northfold",
    name: "Northfold",
    plan: "team",
    theme: "synergy",
    role: "owner",
    billingEmail: "billing@northfold.example",
    invoicePrefix: "NF",
  },
  {
    id: "harbour-pine",
    name: "Harbour & Pine",
    plan: "company",
    theme: "harbor",
    role: "admin",
    billingEmail: "finance@harbourpine.example",
    invoicePrefix: "HP",
  },
  {
    id: "lumen",
    name: "Lumen Studio",
    plan: "starter",
    theme: "moss",
    role: "member",
    billingEmail: "billing@lumen.example",
    invoicePrefix: "LS",
  },
] as const satisfies readonly Tenant[];

export type TenantId = (typeof tenants)[number]["id"];

/** What each plan allows. */
export const planLimits: Record<PlanId, { seats: number; storage: number }> = {
  starter: { seats: 3, storage: 20e9 },
  team: { seats: 12, storage: 100e9 },
  company: { seats: 50, storage: 1e12 },
};

/** Tells whether a value names a workspace of the signed-in person. */
export function isTenantId(value: unknown): value is TenantId {
  return tenants.some(({ id }) => id === value);
}

/** Returns the details of a workspace. */
export function getTenant(id: TenantId): Tenant & { id: TenantId } {
  return tenants.find((tenant) => tenant.id === id) ?? tenants[0];
}

/** Tells whether a role may change people, roles and connections. */
export function canManage(role: WorkspaceRole) {
  return role === "owner" || role === "admin";
}

/** Turns a path inside the app into a full one, such as `/lumen/board`. */
export function workspacePath(tenantId: TenantId, href: string) {
  return href === "/" ? `/${tenantId}` : `/${tenantId}${href}`;
}

/** Takes the workspace off a full path, so `/lumen/board` gives `/board`. */
export function pathInWorkspace(pathname: string) {
  return `/${pathname.split("/").slice(2).join("/")}`;
}
