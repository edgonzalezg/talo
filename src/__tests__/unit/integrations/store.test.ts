import { describe, expect, it } from "vitest";
import { useIntegrations } from "@/features/integrations/model/store";

describe("integrations store", () => {
  it("toggles connection state without affecting other workspaces", () => {
    const northfold = useIntegrations.forTenant("northfold");
    const lumen = useIntegrations.forTenant("lumen");
    const beforeLumen = lumen.getState().items.find((item) => item.id === "int-xero")?.connected;
    northfold.getState().setConnected("int-xero", true);
    expect(northfold.getState().items.find((item) => item.id === "int-xero")?.connected).toBe(true);
    expect(lumen.getState().items.find((item) => item.id === "int-xero")?.connected).toBe(beforeLumen);
  });
});
