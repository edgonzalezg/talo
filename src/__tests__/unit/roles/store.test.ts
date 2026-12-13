import { describe, expect, it } from "vitest";
import { useRoles } from "@/features/roles/model/store";

describe("roles store", () => {
  it("keeps owner locked and toggles permissions on other roles", () => {
    const store = useRoles.forTenant("northfold");
    const ownerCount = store.getState().roles.find((r) => r.id === "role-owner")!.permissions.length;
    store.getState().togglePermission("role-owner", "work.read");
    expect(store.getState().roles.find((r) => r.id === "role-owner")!.permissions).toHaveLength(ownerCount);

    store.getState().togglePermission("role-guest", "money.read");
    expect(store.getState().roles.find((r) => r.id === "role-guest")!.permissions).toContain("money.read");
  });
});
