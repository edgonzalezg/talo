import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { customersByTenant } from "./data";
import type { Contact, Customer } from "./types";

interface CustomersState {
  customers: Customer[];
  /** Company to bring into view when the map opens. */
  focusedId: string | null;
  focus: (id: string | null) => void;
  /** Adds a company, or replaces the one with the same id. */
  save: (customer: Customer) => void;
  remove: (id: string) => void;
  addContact: (customerId: string, contact: Contact) => void;
}

/** Companies of the workspace, shared by the directory and the map. */
export const useCustomers = createTenantStore<CustomersState>(
  (tenantId) => (set) => ({
    customers: customersByTenant[tenantId],
    focusedId: null,
    focus: (focusedId) => set({ focusedId }),
    save: (customer) =>
      set(({ customers }) => ({
        customers: customers.some(({ id }) => id === customer.id)
          ? customers.map((item) => (item.id === customer.id ? customer : item))
          : [...customers, customer],
      })),
    remove: (id) =>
      set(({ customers, focusedId }) => ({
        customers: customers.filter((customer) => customer.id !== id),
        focusedId: focusedId === id ? null : focusedId,
      })),
    addContact: (customerId, contact) =>
      set(({ customers }) => ({
        customers: customers.map((customer) =>
          customer.id === customerId
            ? { ...customer, contacts: [...customer.contacts, contact] }
            : customer,
        ),
      })),
  }),
);
