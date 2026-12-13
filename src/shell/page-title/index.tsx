"use client";

import { useTenant } from "@/shared/tenancy/tenant-context";

/** Names the browser tab after the page and the workspace. */
export function PageTitle({ title }: { title: string }) {
  return <title>{`${title} · ${useTenant().name}`}</title>;
}
