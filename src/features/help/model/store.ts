import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialTickets } from "../data";
import type { SupportTicket, TicketStatus } from "./types";

interface HelpState {
  tickets: readonly SupportTicket[];
  /** Adds a new support ticket to the top of the queue. */
  addTicket: (ticket: SupportTicket) => void;
  /** Changes status of an existing ticket. */
  setStatus: (id: string, status: TicketStatus) => void;
}

/** Workspace-scoped store for support tickets. */
export const useHelp = createTenantStore<HelpState>((tenantId) => (set) => ({
  tickets: initialTickets[tenantId],
  addTicket: (ticket) =>
    set(({ tickets }) => ({ tickets: [ticket, ...tickets] })),
  setStatus: (id, status) =>
    set(({ tickets }) => ({
      tickets: tickets.map((ticket) =>
        ticket.id === id ? { ...ticket, status } : ticket,
      ),
    })),
}));
