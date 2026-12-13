import { createStore, type StateCreator, type StoreApi, useStore } from "zustand";
import { useTenant } from "./tenant-context";
import type { TenantId } from "./tenants";

/** Hook of a tenant store; reads the store of the open workspace. */
interface TenantStoreHook<State> {
  (): State;
  <Selected>(selector: (state: State) => Selected): Selected;
  /** Returns the store of one workspace, for use outside components. */
  forTenant: (tenantId: TenantId) => StoreApi<State>;
}

/** Creates a store with a separate copy per workspace, so data never mixes. */
export function createTenantStore<State>(
  createState: (tenantId: TenantId) => StateCreator<State>,
): TenantStoreHook<State> {
  const stores = new Map<TenantId, StoreApi<State>>();

  const forTenant = (tenantId: TenantId) => {
    const store =
      stores.get(tenantId) ?? createStore<State>()(createState(tenantId));
    stores.set(tenantId, store);
    return store;
  };

  function useTenantStore<Selected>(selector?: (state: State) => Selected) {
    const store = forTenant(useTenant().id);
    return useStore(store, selector ?? ((state) => state as never));
  }

  return Object.assign(useTenantStore, { forTenant }) as TenantStoreHook<State>;
}
