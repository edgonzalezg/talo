"use client";

import type { ReactNode } from "react";
import { TenantProvider } from "@/shared/tenancy/tenant-context";
import type { TenantId } from "@/shared/tenancy/tenants";
import { PreferencesSync } from "@/shared/theme/preferences-sync";
import { Providers } from "../providers";
import { Sidebar } from "../sidebar";

interface AppShellProps {
  tenantId: TenantId;
  children: ReactNode;
}

/** Frame around every page: floating sidebar, content column and global layers. */
export function AppShell({ tenantId, children }: AppShellProps) {
  return (
    <TenantProvider tenantId={tenantId}>
      <Providers>
        <PreferencesSync />
        <a
          href="#content"
          className="fixed start-4 top-4 z-50 -translate-y-20 rounded-md bg-accent px-4 py-2 text-sm text-on-accent transition-transform duration-200 ease-out focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="isolate flex min-h-dvh gap-inset p-inset">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col gap-inset">{children}</div>
        </div>
      </Providers>
    </TenantProvider>
  );
}
