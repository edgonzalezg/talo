import { notFound } from "next/navigation";
import { isTenantId, tenants } from "@/shared/tenancy/tenants";
import { AppShell } from "@/shell/app-shell";

// The whole shell depends on the workspace, so only switching workspace may wait.
export const instant = false;

/** Prerenders every page for each known workspace. */
export function generateStaticParams() {
  return tenants.map(({ id }) => ({ workspace: id }));
}

/** Opens the shell for one workspace; other addresses are not found. */
export default async function WorkspaceLayout({
  children,
  params,
}: LayoutProps<"/[workspace]">) {
  const { workspace } = await params;
  if (!isTenantId(workspace)) notFound();
  return <AppShell tenantId={workspace}>{children}</AppShell>;
}
