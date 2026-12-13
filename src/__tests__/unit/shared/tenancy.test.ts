import { describe, expect, it } from "vitest";
import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { isTenantId, pathInWorkspace, tenants, workspacePath } from "@/shared/tenancy/tenants";

interface Counter {
  owner: string;
  count: number;
  add: () => void;
}

describe("createTenantStore", () => {
  const useCounter = createTenantStore<Counter>((owner) => (set) => ({
    owner,
    count: 0,
    add: () => set(({ count }) => ({ count: count + 1 })),
  }));

  it("keeps the changes of a workspace away from the others", () => {
    useCounter.forTenant("northfold").getState().add();
    expect(useCounter.forTenant("northfold").getState().count).toBe(1);
    expect(useCounter.forTenant("lumen").getState().count).toBe(0);
  });

  it("starts each store with its own workspace", () => {
    for (const { id } of tenants) {
      expect(useCounter.forTenant(id).getState().owner).toBe(id);
    }
  });
});

describe("workspace paths", () => {
  it.each(["/", "/board", "/invoices/42"])("goes there and back for %s", (href) => {
    expect(pathInWorkspace(workspacePath("lumen", href))).toBe(href);
  });

  it("knows only the workspaces of the person", () => {
    expect(isTenantId("lumen")).toBe(true);
    expect(isTenantId("someone-else")).toBe(false);
    expect(isTenantId(undefined)).toBe(false);
  });
});
