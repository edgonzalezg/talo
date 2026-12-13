"use client";

import Link from "next/link";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
} from "react";
import { getPeople } from "@/shared/lib/people";
import { getTenant, type TenantId, workspacePath } from "./tenants";

const TenantContext = createContext<TenantId | null>(null);

interface TenantProviderProps {
  tenantId: TenantId;
  children: ReactNode;
}

/** Sets the workspace that everything below it reads and writes. */
export function TenantProvider({ tenantId, children }: TenantProviderProps) {
  return <TenantContext value={tenantId}>{children}</TenantContext>;
}

/** Returns the workspace that is open. */
export function useTenant() {
  const tenantId = useContext(TenantContext);
  if (!tenantId) throw new Error("useTenant needs a TenantProvider above it.");
  return getTenant(tenantId);
}

/** Returns the open workspace, or null on pages outside of them. */
export function useOptionalTenant() {
  const tenantId = useContext(TenantContext);
  return tenantId && getTenant(tenantId);
}

/** Returns the people of the open workspace. */
export function usePeople() {
  return getPeople(useTenant().id);
}

interface WorkspaceLinkProps extends Omit<ComponentProps<typeof Link>, "href"> {
  /** Path inside the workspace, such as `/board`. */
  href: string;
}

/** Link to a page of the open workspace. */
export function WorkspaceLink({ href, ...props }: WorkspaceLinkProps) {
  return <Link href={workspacePath(useTenant().id, href)} {...props} />;
}
