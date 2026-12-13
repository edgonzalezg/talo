import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { eventsByTenant } from "../data";
import type { PlannerEvent } from "./types";

interface PlannerState {
  events: PlannerEvent[];
  /** Adds an event, or replaces the one with the same id. */
  save: (event: PlannerEvent) => void;
  /** Changes when an event happens, after a drag or a resize. */
  reschedule: (id: string, start: string, end: string) => void;
  remove: (id: string) => void;
}

/** Events of the shared schedule. */
export const usePlanner = createTenantStore<PlannerState>((tenantId) => (set) => ({
  events: eventsByTenant[tenantId],
  save: (event) =>
    set(({ events }) => ({
      events: events.some(({ id }) => id === event.id)
        ? events.map((item) => (item.id === event.id ? event : item))
        : [...events, event],
    })),
  reschedule: (id, start, end) =>
    set(({ events }) => ({
      events: events.map((event) =>
        event.id === id ? { ...event, start, end } : event,
      ),
    })),
  remove: (id) =>
    set(({ events }) => ({ events: events.filter((event) => event.id !== id) })),
}));
