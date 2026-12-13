import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialIntegrations } from "../data";
import type { IntegrationItem } from "./types";

interface IntegrationsState {
  items: readonly IntegrationItem[];
  /** Switches one integration between connected and paused. */
  setConnected: (id: string, connected: boolean) => void;
  /** Updates the webhook endpoint of an integration. */
  updateEndpoint: (id: string, endpoint: string) => void;
}

/** Workspace-scoped store for connected apps and webhook configuration. */
export const useIntegrations = createTenantStore<IntegrationsState>(
  (tenantId) => (set) => ({
    items: initialIntegrations[tenantId],
    setConnected: (id, connected) =>
      set(({ items }) => ({
        items: items.map((item) =>
          item.id === id
            ? {
                ...item,
                connected,
                lastSync: connected ? "Just now" : item.lastSync,
              }
            : item,
        ),
      })),
    updateEndpoint: (id, endpoint) =>
      set(({ items }) => ({
        items: items.map((item) =>
          item.id === id ? { ...item, endpoint, lastSync: "Just now" } : item,
        ),
      })),
  }),
);
