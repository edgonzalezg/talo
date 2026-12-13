"use client";

import { CaretUpDownIcon, CheckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTenant } from "@/shared/tenancy/tenant-context";
import {
  pathInWorkspace,
  type Tenant,
  tenants,
  workspacePath,
} from "@/shared/tenancy/tenants";
import { Menu, MenuLinkItem } from "@/shared/ui/menu";
import { BrandMark } from "../brand";

/** Name of a workspace over its plan. */
function WorkspaceName({ name, plan }: Pick<Tenant, "name" | "plan">) {
  return (
    <span className="min-w-0 flex-1 text-start">
      <span className="block truncate text-sm leading-5 font-semibold text-ink">
        {name}
      </span>
      <span className="block text-xs text-ink-subtle capitalize">
        {plan} plan
      </span>
    </span>
  );
}

/** Open workspace at the top of the sidebar; its menu moves to another one. */
export function WorkspaceSwitcher() {
  const tenant = useTenant();
  const href = pathInWorkspace(usePathname());

  return (
    <div className="shrink-0 p-1.5">
      <Menu
        align="start"
        className="w-64"
        trigger={
          <button
            type="button"
            aria-label={`Workspace ${tenant.name}`}
            className="press group/brand flex h-15 w-full items-center gap-3 overflow-hidden rounded-md px-1.5 hover:bg-hover data-popup-open:bg-hover"
          >
            <BrandMark />
            <span className="flex min-w-0 flex-1 items-center gap-2 pe-3 transition-opacity duration-150 rail:opacity-0">
              <WorkspaceName {...tenant} />
              <CaretUpDownIcon
                size={16}
                aria-hidden
                className="shrink-0 text-ink-subtle"
              />
            </span>
          </button>
        }
      >
        {tenants.map(({ id, name, plan, theme }) => (
          <MenuLinkItem
            key={id}
            aria-current={id === tenant.id || undefined}
            className="h-auto justify-start gap-3 py-2"
            render={<Link href={workspacePath(id, href)} />}
          >
            <span data-theme={theme} className="contents">
              <BrandMark className="size-8" />
            </span>
            <WorkspaceName name={name} plan={plan} />
            {id === tenant.id && <CheckIcon size={14} weight="bold" />}
          </MenuLinkItem>
        ))}
      </Menu>
    </div>
  );
}
