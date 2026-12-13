import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { invoicesByTenant } from "../data";
import type { Invoice } from "./types";

interface InvoicesState {
  invoices: Invoice[];
  /** Adds an invoice at the top, or replaces the one with the same number. */
  save: (invoice: Invoice) => void;
  setState: (id: string, state: Invoice["state"]) => void;
}

/** Invoices of the workspace, newest first. */
export const useInvoices = createTenantStore<InvoicesState>((tenantId) => (set) => ({
  invoices: invoicesByTenant[tenantId],
  save: (invoice) =>
    set(({ invoices }) => ({
      invoices: invoices.some(({ id }) => id === invoice.id)
        ? invoices.map((item) => (item.id === invoice.id ? invoice : item))
        : [invoice, ...invoices],
    })),
  setState: (id, state) =>
    set(({ invoices }) => ({
      invoices: invoices.map((invoice) =>
        invoice.id === id ? { ...invoice, state } : invoice,
      ),
    })),
}));
