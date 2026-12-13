import { createTenantStore } from "@/shared/tenancy/tenant-store";
import type { TenantId } from "@/shared/tenancy/tenants";

export interface Notification {
  id: string;
  title: string;
  detail: string;
  /** Local ISO date and time. */
  at: string;
  href: string;
  read: boolean;
}

const samples: Record<TenantId, Notification[]> = {
  northfold: [
    { id: "n1", title: "NF-2041 is 12 days late", detail: "Calder Freight has not answered the last reminder", at: "2026-12-14T09:02:00", href: "/invoices", read: false },
    { id: "n2", title: "Idris asked for a review", detail: "New empty states for the file vault", at: "2026-12-14T08:40:00", href: "/board", read: false },
    { id: "n3", title: "Storage passed 90%", detail: "About three weeks left at the current pace", at: "2026-12-13T17:15:00", href: "/billing", read: true },
  ],
  "harbour-pine": [
    { id: "n1", title: "A delivery left Gdansk", detail: "48 oak panels, due in Bristol on Thursday", at: "2026-12-14T07:30:00", href: "/map", read: false },
    { id: "n2", title: "Tomas sent an expense", detail: "Saw blades, $486.00", at: "2026-12-13T16:20:00", href: "/expenses", read: true },
  ],
  lumen: [
    { id: "n1", title: "Hana finished the retouching", detail: "Osprey portraits are ready to send", at: "2026-12-14T09:48:00", href: "/board", read: false },
  ],
};

interface NotificationsStore {
  items: Notification[];
  markRead: (id: string) => void;
  markAllRead: () => void;
}

/** Store for the notices behind the bell. */
export const useNotifications = createTenantStore<NotificationsStore>(
  (tenantId) => (set) => ({
    items: samples[tenantId],
    markRead: (id) =>
      set(({ items }) => ({
        items: items.map((item) => (item.id === id ? { ...item, read: true } : item)),
      })),
    markAllRead: () =>
      set(({ items }) => ({
        items: items.map((item) => ({ ...item, read: true })),
      })),
  }),
);
